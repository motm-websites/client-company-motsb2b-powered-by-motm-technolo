import { useState } from 'react';
import { PROJECT_ID } from '@/config/site';
import { useToast } from '@/hooks/use-toast';

interface LeadData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message?: string;
  [key: string]: any;
}

export function useLeadCapture() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const submitLead = async (data: LeadData) => {
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);

    try {
      const response = await fetch('https://studio.b2botix.ai/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          projectId: PROJECT_ID,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit. Please try again.');
      }

      setIsSuccess(true);
      toast({
        title: "Request Received",
        description: "We'll be in touch shortly to discuss your pipeline.",
      });
      return true;
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      toast({
        title: "Submission Error",
        description: err.message || 'An error occurred',
        variant: "destructive",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submitLead,
    isSubmitting,
    isSuccess,
    error,
    reset: () => {
      setIsSuccess(false);
      setError(null);
    }
  };
}
