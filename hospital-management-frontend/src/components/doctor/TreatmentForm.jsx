import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { doctorsAPI } from '../../services/doctors';
import { patientsAPI } from '../../services/patients';
import LoadingSpinner from '../common/LoadingSpinner';
import { Plus, Trash2, Search } from 'lucide-react';
import { toast } from 'react-toastify';

const TreatmentForm = ({ patient, onPatientSelect }) => {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [prescriptionItems, setPrescriptionItems] = useState([{ medicine: '', dosage: '', duration: '', instructions: '' }]);
  const [showPatientSearch, setShowPatientSearch] = useState(!patient);

  useEffect(() => {
    if (!patient) {
      fetchPatients();
    }
  }, [patient]);

  const fetchPatients = async () => {
    try {
      const response = await patientsAPI.getAll({ limit: 100 });
      setPatients(response.data.patients);
    } catch (error) {
      toast.error('Failed to fetch patients');
    }
  };

  const addPrescriptionItem = () => {
    setPrescriptionItems([...prescriptionItems, { medicine: '', dosage: '', duration: '', instructions: '' }]);
  };

  const removePrescriptionItem = (index) => {
    if (prescriptionItems.length > 1) {
      const newItems = prescriptionItems.filter((_, i) => i !== index);
      setPrescriptionItems(newItems);
    }
  };

  const updatePrescriptionItem = (index, field, value) => {
    const newItems = [...prescriptionItems];
    newItems[index][field] = value;
    setPrescriptionItems(newItems);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const treatmentData = {
        ...data,
        patient: patient?._id || data.patient,
        prescription: prescriptionItems,
      };

      await doctorsAPI.createTreatment(treatmentData);
      toast.success('Treatment recorded successfully!');
      reset();
      setPrescriptionItems([{ medicine: '', dosage: '', duration: '', instructions: '' }]);
      if (patient) {
        onPatientSelect(null);
      }
    } catch (error) {
      toast.error('Failed to record treatment');
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          {patient ? `Treatment for ${patient.name}` : 'Record Treatment'}
        </h3>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        {/* Patient Selection */}
        {showPatientSearch && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Patient</label>
            <div className="mt-1 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patient by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              {searchTerm && filteredPatients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                  {filteredPatients.map(p => (
                    <div
                      key={p._id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        onPatientSelect(p);
                        setShowPatientSearch(false);
                        setSearchTerm('');
                      }}
                    >
                      <div className="font-medium">{p.name}</div>
                      <div className="text-sm text-gray-500">ID: {p.patientId}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {patient && (
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium text-blue-900">Selected Patient</h4>
                <p className="text-blue-700">{patient.name} (ID: {patient.patientId})</p>
                <p className="text-blue-600 text-sm">
                  {patient.gender}, {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()} years old
                  {patient.bloodGroup && `, Blood Group: ${patient.bloodGroup}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onPatientSelect(null);
                  setShowPatientSearch(true);
                }}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Change Patient
              </button>
            </div>
          </div>
        )}

        {patient && (
          <>
            {/* Diagnosis */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Diagnosis</label>
              <textarea
                rows={3}
                {...register('diagnosis', { required: 'Diagnosis is required' })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Enter diagnosis..."
              />
              {errors.diagnosis && <p className="mt-1 text-sm text-red-600">{errors.diagnosis.message}</p>}
            </div>

            {/* Symptoms */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Symptoms</label>
              <input
                type="text"
                {...register('symptoms')}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Separate symptoms with commas (e.g., fever, headache, cough)"
              />
            </div>

            {/* Prescription */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-md font-medium text-gray-900">Prescription</h4>
                <button
                  type="button"
                  onClick={addPrescriptionItem}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Medicine
                </button>
              </div>

              <div className="space-y-4">
                {prescriptionItems.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-4 items-end border border-gray-200 rounded-lg p-4">
                    <div className="col-span-4">
                      <label className="block text-sm font-medium text-gray-700">Medicine</label>
                      <input
                        type="text"
                        value={item.medicine}
                        onChange={(e) => updatePrescriptionItem(index, 'medicine', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Medicine name"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Dosage</label>
                      <input
                        type="text"
                        value={item.dosage}
                        onChange={(e) => updatePrescriptionItem(index, 'dosage', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        placeholder="e.g., 500mg"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Duration</label>
                      <input
                        type="text"
                        value={item.duration}
                        onChange={(e) => updatePrescriptionItem(index, 'duration', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        placeholder="e.g., 7 days"
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Instructions</label>
                      <input
                        type="text"
                        value={item.instructions}
                        onChange={(e) => updatePrescriptionItem(index, 'instructions', e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        placeholder="e.g., After meals"
                      />
                    </div>
                    <div className="col-span-1">
                      <button
                        type="button"
                        onClick={() => removePrescriptionItem(index)}
                        className="p-2 text-red-600 hover:text-red-800"
                        disabled={prescriptionItems.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
              <textarea
                rows={3}
                {...register('notes')}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Any additional notes or recommendations..."
              />
            </div>

            {/* Follow-up Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Follow-up Date (Optional)</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                {...register('followUpDate')}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  reset();
                  setPrescriptionItems([{ medicine: '', dosage: '', duration: '', instructions: '' }]);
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
                Save Treatment
              </button>
            </div>
          </>
        )}

        {!patient && !showPatientSearch && (
          <div className="text-center py-8">
            <p className="text-gray-500">Please select a patient to begin treatment</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default TreatmentForm;