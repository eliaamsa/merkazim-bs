'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, User, Users, CreditCard, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/lib/supabase';

interface RegistrationWizardProps {
  course: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationWizard({ course, isOpen, onClose }: RegistrationWizardProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    participantType: 'self',
    firstName: '',
    lastName: '',
    idNumber: '',
    phone: '',
    email: '',
    paymentMethod: 'credit_card',
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // 1. Try to find or create a profile for the user
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('id')
        .eq('id_number', formData.idNumber)
        .single();

      let userId = profile?.id;

      if (!userId) {
        // In a real app, we'd handle Auth here. For now, let's simulate a guest profile.
        console.log('Guest registration logic here');
      }

      // 2. Simulate Payment Gateway call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 3. Create registration record
      const { error: regError } = await supabase
        .from('registrations')
        .insert({
          course_id: course.id,
          user_id: userId,
          amount_paid: course.pricing.monthly,
          payment_status: 'paid',
          payment_method: formData.paymentMethod,
        });

      if (regError) throw regError;

      setStep(4);
    } catch (err) {
      console.error('Registration failed:', err);
      alert('אירעה שגיאה במהלך ההרשמה. נא לנסות שוב או ליצור קשר עם המזכירות.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-3xl" dir="rtl">
        <DialogHeader className="p-6 border-b bg-neutral-50">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-neutral-900">
              הרשמה ל-{course.title}
            </DialogTitle>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map(s => (
                <div
                  key={s}
                  className={`w-2 h-2 rounded-full transition-colors ${s <= step ? 'bg-primary' : 'bg-neutral-300'}`}
                />
              ))}
            </div>
          </C-DialogHeader>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold">מי נרשם לחוג?</h3>
                  <p className="text-neutral-500">בחר את סוג הנרשם כדי שנוכל להתאים את הטופס</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'self', label: 'אני', icon: User, desc: 'נרשם עבור עצמי' },
                    { id: 'child', label: 'ילד/ה', icon: Users, desc: 'נרשם עבור הילדים' },
                    { id: 'group', label: 'קבוצה', icon: Users, desc: 'הרשמה קבוצתית' },
                  ].map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setFormData(p => ({ ...p, participantType: type.id }))}
                      className={`cursor-pointer p-6 rounded-2xl border-2 transition-all text-center space-y-3 ${
                        formData.participantType === type.id ? 'border-primary bg-primary-light' : 'border-neutral-100 hover:border-neutral-300'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${formData.participantType === type.id ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-500'}`}>
                        <type.icon className="w-6 h-6" />
                      </div>
                      <span className="block font-bold text-neutral-900">{type.label}</span>
                      <span className="block text-xs text-neutral-500">{type.desc}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2 mb-6">
                  <h3 className="text-xl font-bold">פרטים אישיים</h3>
                  <p className="text-neutral-500">נא למלא את הפרטים המדויקים לצורך רישום</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700">שם פרטי</label>
                    <Input
                      placeholder="ישראל"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700">שם משפחה</label>
                    <Input
                      placeholder="ישראלי"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700">מספר ת.ז.</label>
                    <Input
                      placeholder="000000000"
                      value={formData.idNumber}
                      onChange={(e) => handleInputChange('idNumber', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700">טלפון</label>
                    <Input
                      placeholder="050-0000000"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">אימייל</label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2 mb-6">
                  <h3 className="text-xl font-bold">סיכום ותשלום</h3>
                  <p className="text-neutral-500">בדוק את הפרטים ובחר אמצעי תשלום</p>
                </div>

                <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-200 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">חוג:</span>
                    <span className="font-bold text-neutral-900">{course.title}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">נרשם:</span>
                    <span className="font-bold text-neutral-900">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-neutral-200">
                    <span className="text-lg font-bold">סה"כ לתשלום:</span>
                    <span className="text-2xl font-bold text-primary">₪{course.pricing.monthly}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-neutral-700">בחר אמצעי תשלום</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'credit_card', label: 'כרטיס אשראי', icon: CreditCard },
                      { id: 'bit', label: 'Bit / Apple Pay', icon: Users },
                    ].map((method) => (
                      <div
                        key={method.id}
                        onClick={() => setFormData(p => ({ ...p, paymentMethod: method.id }))}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                          formData.paymentMethod === method.id ? 'border-primary bg-primary-light' : 'border-neutral-100 hover:border-neutral- la-f7789c32'
                        }`}
                      >
                        <method.icon className={`w-5 h-5 ${formData.participantType === method.id ? 'text-primary' : 'text-neutral-500'}`} />
                        <span className="font-medium">{method.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-8"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-neutral-900">נרשמת בהצלחה!</h3>
                <p className="text-neutral-600 max-w-xs mx-auto leading-relaxed">
                  ההרשמה שלך ל{course.title} התקבלה. קיבלת אישור למספר הטלפון והמייל שלך.
                </p>
                <Button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-6 rounded-xl text-lg" onClick={onClose}>
                  סגור חלון
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-12 pt-6 border-t border-neutral-100">
            <Button
              variant="ghost"
              onClick={prevStep}
              disabled={step === 1}
              className="text-neutral-500 hover:text-neutral-900"
            >
              <ArrowRight className="ml-2 w-4 h-4" /> חזור
            </Button>
            <Button
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-6 rounded-xl"
              onClick={step === 3 ? handleSubmit : nextStep}
              disabled={step === 4 || loading}
            >
              {loading ? 'מעבד תשלום...' : step === 3 ? 'בצע תשלום וסיים' : 'המשך'} <ArrowLeft className="mr-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
