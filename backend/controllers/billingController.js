import Billing from '../models/Billing.js';
import Patient from '../models/Patient.js';

const generateBillId = () => {
  return `BILL${Date.now()}`;
};

export const createBill = async (req, res) => {
  try {
    const { items, patient, appointment } = req.body;
    
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    const totalAmount = subtotal - (req.body.discount || 0) + (req.body.tax || 0);
    const dueAmount = totalAmount - (req.body.paidAmount || 0);

    const billData = {
      ...req.body,
      billId: generateBillId(),
      subtotal,
      totalAmount,
      dueAmount,
      createdBy: req.user._id,
    };

    const bill = await Billing.create(billData);
    
    const populatedBill = await Billing.findById(bill._id)
      .populate('patient', 'name patientId phone')
      .populate('appointment', 'appointmentId appointmentDate')
      .populate('createdBy', 'name');

    res.status(201).json(populatedBill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getBills = async (req, res) => {
  try {
    const { page = 1, limit = 10, paymentStatus, search = '' } = req.query;
    
    const query = {
      ...(paymentStatus && { paymentStatus }),
      ...(search && {
        $or: [
          { billId: { $regex: search, $options: 'i' } },
          { 'patient.name': { $regex: search, $options: 'i' } },
        ],
      }),
    };

    const bills = await Billing.find(query)
      .populate('patient', 'name patientId phone')
      .populate('appointment', 'appointmentId')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Billing.countDocuments(query);

    res.json({
      bills,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updatePayment = async (req, res) => {
  try {
    const { paidAmount, paymentMethod } = req.body;
    
    const bill = await Billing.findById(req.params.id);
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }

    const newPaidAmount = bill.paidAmount + paidAmount;
    const newDueAmount = bill.totalAmount - newPaidAmount;
    const paymentStatus = newDueAmount <= 0 ? 'paid' : 
                         newPaidAmount > 0 ? 'partial' : 'pending';

    const updatedBill = await Billing.findByIdAndUpdate(
      req.params.id,
      {
        paidAmount: newPaidAmount,
        dueAmount: newDueAmount,
        paymentStatus,
        paymentMethod,
      },
      { new: true }
    ).populate('patient', 'name patientId phone');

    res.json(updatedBill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};