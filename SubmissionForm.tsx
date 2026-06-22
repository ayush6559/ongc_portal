import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { useNavigate } from 'react-router-dom'

type FormData = {
  step1: {
    cpf: string
    name: string
    designation: string
    location: string
    email: string
    phone: string
  }
  step2: {
    trgNo: string
    trainingName: string
    vendor: string
    instructor: string
    venue: string
    dateFrom: string
    dateTo: string
    nod: number
    method: string
    totalDays: string
    remarks: string
  }
}

export default function SubmissionForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const navigate = useNavigate()
  const [formData, setFormData] = useState<FormData>({
    step1: {
      cpf: '',
      name: '',
      designation: '',
      location: '',
      email: '',
      phone: ''
    },
    step2: {
      trgNo: '',
      trainingName: '',
      vendor: '',
      instructor: '',
      venue: '',
      dateFrom: '',
      dateTo: '',
      nod: 0,
      method: '',
      totalDays: '',
      remarks: ''
    }
  })

  const handleStep1Change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      step1: {
        ...prev.step1,
        [e.target.name]: e.target.value
      }
    }))
  }

  const handleStep2Change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      step2: {
        ...prev.step2,
        [e.target.name]: e.target.value
      }
    }))
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = () => {
    const submissions = JSON.parse(localStorage.getItem('submissions') || '[]')
    submissions.push({
      id: Date.now(),
      ...formData.step1,
      ...formData.step2,
      createdAt: new Date().toISOString()
    })
    localStorage.setItem('submissions', JSON.stringify(submissions))
    alert('Submission successful!')
    navigate('/submissions')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">New Submission</h2>

            <div className="mb-8">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map(step => (
                  <div key={step} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        step <= currentStep ? 'bg-ongc-blue text-white' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {step}
                    </div>
                    {step < 3 && (
                      <div
                        className={`w-24 h-1 mx-4 ${step < currentStep ? 'bg-ongc-blue' : 'bg-gray-200'}`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-center w-10">Personal Info</span>
                <span className="text-center w-10 -ml-10">Training Details</span>
                <span className="text-center w-10">Review</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                      <input
                        type="text"
                        name="cpf"
                        value={formData.step1.cpf}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.step1.name}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.step1.designation}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.step1.location}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.step1.email}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.step1.phone}
                        onChange={handleStep1Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold mb-4">Training Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">TRG No.</label>
                      <input
                        type="text"
                        name="trgNo"
                        value={formData.step2.trgNo}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Training Name</label>
                      <input
                        type="text"
                        name="trainingName"
                        value={formData.step2.trainingName}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Vendor</label>
                      <input
                        type="text"
                        name="vendor"
                        value={formData.step2.vendor}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
                      <input
                        type="text"
                        name="instructor"
                        value={formData.step2.instructor}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                      <input
                        type="text"
                        name="venue"
                        value={formData.step2.venue}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date From</label>
                      <input
                        type="date"
                        name="dateFrom"
                        value={formData.step2.dateFrom}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date To</label>
                      <input
                        type="date"
                        name="dateTo"
                        value={formData.step2.dateTo}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">No. of Days</label>
                      <input
                        type="number"
                        name="nod"
                        value={formData.step2.nod}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
                      <select
                        name="method"
                        value={formData.step2.method}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      >
                        <option value="">Select Method</option>
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Total Days (Time)</label>
                      <input
                        type="text"
                        name="totalDays"
                        value={formData.step2.totalDays}
                        onChange={handleStep2Change}
                        placeholder="e.g., 9:30AM - 5:30PM"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                      <input
                        type="text"
                        name="remarks"
                        value={formData.step2.remarks}
                        onChange={handleStep2Change}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ongc-blue"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold mb-4">Review & Confirm</h3>
                  <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                    <h4 className="font-medium text-gray-800">Personal Information</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-gray-500">CPF:</span> {formData.step1.cpf}</div>
                      <div><span className="text-gray-500">Name:</span> {formData.step1.name}</div>
                      <div><span className="text-gray-500">Designation:</span> {formData.step1.designation}</div>
                      <div><span className="text-gray-500">Location:</span> {formData.step1.location}</div>
                      <div><span className="text-gray-500">Email:</span> {formData.step1.email}</div>
                      <div><span className="text-gray-500">Phone:</span> {formData.step1.phone}</div>
                    </div>
                    <h4 className="font-medium text-gray-800 mt-4">Training Details</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-gray-500">TRG No.:</span> {formData.step2.trgNo}</div>
                      <div><span className="text-gray-500">Training Name:</span> {formData.step2.trainingName}</div>
                      <div><span className="text-gray-500">Vendor:</span> {formData.step2.vendor}</div>
                      <div><span className="text-gray-500">Instructor:</span> {formData.step2.instructor}</div>
                      <div><span className="text-gray-500">Venue:</span> {formData.step2.venue}</div>
                      <div><span className="text-gray-500">Dates:</span> {formData.step2.dateFrom} to {formData.step2.dateTo}</div>
                      <div><span className="text-gray-500">Method:</span> {formData.step2.method}</div>
                      <div><span className="text-gray-500">Remarks:</span> {formData.step2.remarks}</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-8">
                {currentStep > 1 && (
                  <button
                    onClick={handlePrevious}
                    className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Previous
                  </button>
                )}
                <div className="flex-1" />
                {currentStep < 3 ? (
                  <button
                    onClick={handleNext}
                    className="bg-ongc-blue text-white px-6 py-2 rounded-lg hover:bg-ongc-blue/90 transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
