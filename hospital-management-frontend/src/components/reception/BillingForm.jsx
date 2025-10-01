import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { patientsAPI } from '../../services/patients';
import { billingAPI } from '../../services/billing';
import LoadingSpinner from '../common/LoadingSpinner';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

const BillingForm = () => {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [billItems, setBillItems] = useState([{ description: '', quantity: 1, unitPrice: 0, amount: 0 }]);
  const [searchTerm, setSearchTerm] = useState('');

  const commonServices = [
    { description: 'Consultation Fee', amount: 500 },
    { description: 'Blood Test', amount: 300 },
    { description: 'X-Ray', amount: 800 },
    { description: 'ECG', amount: 600 },
    { description: 'Ultrasound', amount: 1200 },
    { description: 'MRI Scan', amount: 3500 },
    { description: 'CT Scan', amount: 2800 },
  ];

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await patientsAPI.getAll({ limit: 100 });
      setPatients(response.data.patients);
    } catch (error) {
      toast.error('Failed to fetch patients');
    }
  };

  const addBillItem = () => {
    setBillItems([...billItems, { description: '', quantity: 1, unitPrice: 0, amount: 0 }]);
  };

  const removeBillItem = (index) => {
    if (billItems.length > 1) {
      const newItems = billItems.filter((_, i) => i !== index);
      setBillItems(newItems);
    }
  };

  const updateBillItem = (index, field, value) => {
    const newItems = [...billItems];
    newItems[index][field] = value;
    
    if (field === 'quantity' || field === 'unitPrice') {
      const quantity = parseFloat(newItems[index].quantity) || 0;
      const unitPrice = parseFloat(newItems[index].unitPrice) || 0;
      newItems[index].amount = quantity * unitPrice;
    }
    
    setBillItems(newItems);
  };

  const addCommonService = (service) => {
    setBillItems([...billItems, { 
      description: service.description, 
      quantity: 1, 
      unitPrice: service.amount, 
      amount: service.amount 
    }]);
  };

  const calculateTotals = () => {
    const subtotal = billItems.reduce((sum, item) => sum + (item.amount || 0), 0);
    const tax = subtotal * 0.18; // 18% tax
    const discount = watch('discount') || 0;
    const totalAmount = subtotal + tax - discount;
    
    return { subtotal, tax, discount, totalAmount };
  };

  const { subtotal, tax, totalAmount } = calculateTotals();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const billData = {
        ...data,
        items: billItems,
        subtotal,
        tax,
        totalAmount,
        dueAmount: totalAmount - (parseFloat(data.paidAmount) || 0),
        paymentStatus: (parseFloat(data.paidAmount) || 0) >= totalAmount ? 'paid' : 
                     (parseFloat(data.paidAmount) || 0) > 0 ? 'partial' : 'pending'
      };

      await billingAPI.create(billData);
      toast.success('Bill created successfully!');
      reset();
      setBillItems([{ description: '', quantity: 1, unitPrice: 0, amount: 0 }]);
    } catch (error) {
      toast.error('Failed to create bill');
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Create Bill</h3>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Patient Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Patient</label>
            <div className="mt-1 relative">
              <input
                type="text"
                placeholder="Search patient by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
              {searchTerm && filteredPatients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                  {filteredPatients.map(patient => (
                    <div
                      key={patient._id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setValue('patient', patient._id);
                        setSearchTerm(patient.name);
                      }}
                    >
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-sm text-gray-500">ID: {patient.patientId}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input
              type="hidden"
              {...register('patient', { required: 'Patient is required' })}
            />
            {errors.patient && <p className="mt-1 text-sm text-red-600">{errors.patient.message}</p>}
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Payment Method</label>
            <select
              {...register('paymentMethod', { required: 'Payment method is required' })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select Payment Method</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="insurance">Insurance</option>
              <option value="online">Online</option>
            </select>
            {errors.paymentMethod && <p className="mt-1 text-sm text-red-600">{errors.paymentMethod.message}</p>}
          </div>
        </div>

        {/* Bill Items */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-medium text-gray-900">Bill Items</h4>
            <div className="space-x-2">
              <span className="text-sm text-gray-500">Quick Add:</span>
              {commonServices.slice(0, 3).map(service => (
                <button
                  key={service.description}
                  type="button"
                  onClick={() => addCommonService(service)}
                  className="inline-flex items-center px-2 py-1 text-xs font-medium text-primary-600 bg-primary-50 rounded hover:bg-primary-100"
                >
                  {service.description}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {billItems.map((item, index) => (
              <div key={index} className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-5">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateBillItem(index, 'description', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Item description"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateBillItem(index, 'quantity', parseInt(e.target.value) || 0)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Unit Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.unitPrice}
                    onChange={(e) => updateBillItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Amount (₹)</label>
                  <input
                    type="number"
                    value={item.amount}
                    readOnly
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50"
                  />
                </div>
                <div className="col-span-1">
                  <button
                    type="button"
                    onClick={() => removeBillItem(index)}
                    className="p-2 text-red-600 hover:text-red-800"
                    disabled={billItems.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addBillItem}
            className="mt-4 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </button>
        </div>

        {/* Totals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-700">Subtotal:</span>
              <span className="text-sm text-gray-900">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-700">Tax (18%):</span>
              <span className="text-sm text-gray-900">₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-700">Discount:</span>
              <input
                type="number"
                min="0"
                step="0.01"
                {...register('discount')}
                className="w-24 text-right border border-gray-300 rounded-md shadow-sm py-1 px-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="0.00"
              />
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="text-lg font-bold text-gray-900">Total Amount:</span>
              <span className="text-lg font-bold text-gray-900">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Paid Amount (₹)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              {...register('paidAmount')}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => {
              reset();
              setBillItems([{ description: '', quantity: 1, unitPrice: 0, amount: 0 }]);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {loading && <LoadingSpinner size="small" className="mr-2" />}
            Create Bill
          </button>
        </div>
      </form>
    </div>
  );
};

export default BillingForm;