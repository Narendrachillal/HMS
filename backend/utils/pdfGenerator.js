import PDFDocument from 'pdfkit';

export const generateBillPDF = (bill) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const buffers = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });

      // Add content to PDF
      doc.fontSize(20).text('HOSPITAL BILL', { align: 'center' });
      doc.moveDown();
      
      doc.fontSize(12);
      doc.text(`Bill ID: ${bill.billId}`);
      doc.text(`Patient: ${bill.patient.name}`);
      doc.text(`Date: ${new Date(bill.createdAt).toLocaleDateString()}`);
      doc.moveDown();

      // Bill items
      doc.text('Items:');
      bill.items.forEach(item => {
        doc.text(`- ${item.description}: ${item.quantity} x $${item.unitPrice} = $${item.amount}`);
      });
      
      doc.moveDown();
      doc.text(`Subtotal: $${bill.subtotal}`);
      doc.text(`Tax: $${bill.tax}`);
      doc.text(`Discount: $${bill.discount}`);
      doc.text(`Total Amount: $${bill.totalAmount}`);
      doc.text(`Paid Amount: $${bill.paidAmount}`);
      doc.text(`Due Amount: $${bill.dueAmount}`);
      doc.text(`Payment Status: ${bill.paymentStatus.toUpperCase()}`);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

export const generateLabReportPDF = (labReport) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const buffers = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });

      doc.fontSize(20).text('LABORATORY REPORT', { align: 'center' });
      doc.moveDown();
      
      doc.fontSize(12);
      doc.text(`Report ID: ${labReport.reportId}`);
      doc.text(`Patient: ${labReport.patient.name}`);
      doc.text(`Test: ${labReport.testName}`);
      doc.text(`Date: ${new Date(labReport.testDate).toLocaleDateString()}`);
      doc.moveDown();

      // Test results
      doc.text('Results:');
      if (labReport.results) {
        labReport.results.forEach((value, key) => {
          doc.text(`- ${key}: ${value}`);
        });
      }
      
      doc.moveDown();
      doc.text(`Findings: ${labReport.findings}`);
      doc.text(`Recommendations: ${labReport.recommendations}`);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};