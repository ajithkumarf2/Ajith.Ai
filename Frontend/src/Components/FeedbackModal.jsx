import React, { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { X, Bug, Lightbulb, MessageCircle, ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const FeedbackModal = ({ isOpen, onClose }) => {
  const { user } = useUser();
  const [step, setStep] = useState(1);
  const [feedbackType, setFeedbackType] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');

  if (!isOpen) return null;

  const handleTypeSelect = (type) => {
    setFeedbackType(type);
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
    setFeedbackType(null);
    setFeedbackText('');
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setFeedbackType(null);
      setFeedbackText('');
    }, 200);
  };

  const handleSubmit = async () => {
    if (!feedbackText.trim()) {
      toast.error('Please enter your feedback');
      return;
    }
    
    // Simulate API call
    toast.success('Feedback sent!');
    handleClose();
  };

  const typeConfig = {
    issue: { icon: Bug, title: 'Issue', color: 'text-green-500' },
    idea: { icon: Lightbulb, title: 'Idea', color: 'text-yellow-500' },
    other: { icon: MessageCircle, title: 'Other', color: 'text-gray-700' }
  };

  const CurrentIcon = feedbackType ? typeConfig[feedbackType].icon : null;

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" 
        onClick={handleClose}
      />
      <div 
        className="fixed z-50 bg-white shadow-2xl rounded-2xl p-6 w-[400px] border border-gray-100"
        style={{
          top: '50%',
          right: '80px', // Just to the left of the floating button
          transform: 'translateY(-50%)',
        }}
      >
        {step === 1 ? (
          <div className="flex flex-col gap-6 w-full animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800 text-lg">We would love to hear your feedback</h3>
              <button 
                onClick={handleClose} 
                className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-md hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <button 
                onClick={() => handleTypeSelect('issue')}
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-200 rounded-xl hover:bg-green-50 hover:border-green-200 transition-all group"
              >
                <Bug size={28} className="text-green-500 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-gray-600">Issue</span>
              </button>
              
              <button 
                onClick={() => handleTypeSelect('idea')}
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-200 rounded-xl hover:bg-yellow-50 hover:border-yellow-200 transition-all group"
              >
                <Lightbulb size={28} className="text-yellow-500 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-gray-600">Idea</span>
              </button>
              
              <button 
                onClick={() => handleTypeSelect('other')}
                className="flex flex-col items-center justify-center gap-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all group"
              >
                <MessageCircle size={28} className="text-gray-600 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-gray-600">Other</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 w-full animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="flex items-center justify-between">
              <button 
                onClick={handleBack} 
                className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-md border border-gray-200 hover:bg-gray-100"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-2 font-medium text-gray-800">
                {CurrentIcon && <CurrentIcon size={18} className={typeConfig[feedbackType].color} />}
                <span>{typeConfig[feedbackType]?.title}</span>
              </div>

              <button 
                onClick={handleClose} 
                className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-md hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              <input 
                type="email" 
                value={user?.primaryEmailAddress?.emailAddress || '{{user.email}}'} 
                readOnly
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 text-sm focus:outline-none"
              />
              
              <textarea 
                placeholder="Your feedback"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none h-[120px]"
              />
              
              <button 
                onClick={handleSubmit}
                className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors mt-2"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FeedbackModal;
