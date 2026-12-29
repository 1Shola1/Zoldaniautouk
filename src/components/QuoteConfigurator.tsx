import React, {useEffect, useState} from 'react';
import {Check, ChevronLeft, ChevronRight, Upload} from 'lucide-react';
import {useRouter} from '../lib/router';

const VEHICLE_CLASSES = [
  {id: 'Saloon', hint: 'Executive & daily 4-door'},
  {id: 'Coupe', hint: '2-door sports & grand tourer'},
  {id: 'SUV', hint: '4x4, touring & estate'},
  {id: 'Performance / GT', hint: 'M, AMG, RS, Porsche & exotic'},
] as const;

const SERVICE_OPTIONS = [
  'Paint Protection Film (PPF)',
  'Ceramic Coatings',
  'Machine Polishing',
  'Vehicle Detailing',
] as const;

const COVERAGE_OPTIONS = [
  'Full Vehicle',
  'Front-End Protection',
  'Track Pack Coverage',
  'Multi-Stage Paint Correction',
  'Decontamination & Single-Stage',
  'Not Sure — Advise Me',
] as const;

const TIMELINE_OPTIONS = [
  'Within 2 weeks',
  'This month',
  'Next 1–3 months',
  'New vehicle awaiting delivery',
] as const;

interface QuoteResponse {
  reference: string;
  receivedAt: string;
  summary: {
    makeModel: string;
    services: string[];
    coverage: string;
    timeline: string;
  };
  message: string;
}

export function QuoteConfigurator({id = 'quote'}: {id?: string}) {
  const {preselectedService, preselectedCoverage, clearPreselection} = useRouter();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [vehicleClass, setVehicleClass] = useState<string>('Coupe');
  const [makeModel, setMakeModel] = useState('');
  const [registration, setRegistration] = useState('');
  const [services, setServices] = useState<string[]>(['Paint Protection Film (PPF)']);
  const [coverage, setCoverage] = useState<string>('Front-End Protection');
  const [timeline, setTimeline] = useState<string>('This month');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [photoMeta, setPhotoMeta] = useState<{name: string; mimeType: string; byteSize: number} | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<QuoteResponse | null>(null);

  useEffect(() => {
    if (preselectedService || preselectedCoverage) {
      if (preselectedService && (SERVICE_OPTIONS as readonly string[]).includes(preselectedService)) {
        setServices([preselectedService]);
      }
      if (preselectedCoverage && (COVERAGE_OPTIONS as readonly string[]).includes(preselectedCoverage)) {
        setCoverage(preselectedCoverage);
      }
      setConfirmation(null);
      setStep(1);
      clearPreselection();
    }
  }, [preselectedService, preselectedCoverage, clearPreselection]);

  const toggleService = (option: string) => {
    setServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
    setErrors((prev) => {
      const next = {...prev};
      delete next.services;
      return next;
    });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoMeta(null);
      return;
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({...prev, photo: 'Please select a JPG, PNG, or WebP image.'}));
      setPhotoMeta(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({...prev, photo: 'Image must be 5 MB or smaller.'}));
      setPhotoMeta(null);
      return;
    }
    setErrors((prev) => {
      const next = {...prev};
      delete next.photo;
      return next;
    });
    setPhotoMeta({name: file.name, mimeType: file.type, byteSize: file.size});
  };

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (makeModel.trim().length < 2) {
        nextErrors.makeModel = 'Enter your vehicle make and model to continue.';
      }
    } else if (targetStep === 2) {
      if (services.length === 0) {
        nextErrors.services = 'Select at least one service to continue.';
      }
    } else if (targetStep === 3) {
      if (fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (phone.trim().length > 0 && !/^[+0-9()\s-]{7,24}$/.test(phone.trim())) {
        nextErrors.phone = 'Please enter a valid phone number or leave it blank.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allErrors: Record<string, string> = {};
    let firstInvalidStep: 1 | 2 | 3 | null = null;

    if (makeModel.trim().length < 2) {
      allErrors.makeModel = 'Enter your vehicle make and model to continue.';
      if (!firstInvalidStep) firstInvalidStep = 1;
    }
    if (services.length === 0) {
      allErrors.services = 'Select at least one service to continue.';
      if (!firstInvalidStep) firstInvalidStep = 2;
    }
    if (fullName.trim().length < 2) {
      allErrors.fullName = 'Please enter your full name.';
      if (!firstInvalidStep) firstInvalidStep = 3;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      allErrors.email = 'Please enter a valid email address.';
      if (!firstInvalidStep) firstInvalidStep = 3;
    }
    if (phone.trim().length > 0 && !/^[+0-9()\s-]{7,24}$/.test(phone.trim())) {
      allErrors.phone = 'Please enter a valid phone number or leave it blank.';
      if (!firstInvalidStep) firstInvalidStep = 3;
    }

    if (firstInvalidStep !== null) {
      setErrors(allErrors);
      setStep(firstInvalidStep);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          vehicleClass,
          makeModel: makeModel.trim(),
          registration: registration.trim(),
          services,
          coverage,
          timeline,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
          ...(photoMeta
            ? {
                photoMetadata: {
                  mimeType: photoMeta.mimeType,
                  byteSize: photoMeta.byteSize,
                },
              }
            : {}),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors as Record<string, string>);
        }
        setServerError(data?.error || 'Could not record your request. Please check your details.');
        return;
      }

      setConfirmation(data as QuoteResponse);
    } catch {
      setServerError('Network error while submitting your enquiry. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetConfigurator = () => {
    setConfirmation(null);
    setStep(1);
    setMakeModel('');
    setRegistration('');
    setNotes('');
    setPhotoMeta(null);
    setErrors({});
    setServerError(null);
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="salon-section bg-[#101010] text-[#F4F2ED]"
    >
      <div className="salon-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial intro */}
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
              Protection Configurator
            </p>
            <h2 id={`${id}-heading`} className="type-h2 mt-3 text-[#F4F2ED]">
              Request a tailored studio quote.
            </h2>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.6] text-[#A7A7A0]">
              Tell us about your vehicle, the roads you drive, and how you plan to keep it. No automated guesswork—quotes are reviewed individually for paint condition and coverage scope.
            </p>

            {/* Interactive step selector so all 3 categories work directly */}
            <ol className="mt-10 divide-y divide-white/12 border-y border-white/12">
              {[
                {num: 1 as const, label: 'Vehicle details'},
                {num: 2 as const, label: 'Protection scope'},
                {num: 3 as const, label: 'Timeframe & contact'},
              ].map((item) => {
                const isCurrent = step === item.num && !confirmation;
                const isDone = confirmation !== null || step > item.num;
                return (
                  <li key={item.num}>
                    <button
                      type="button"
                      disabled={confirmation !== null}
                      onClick={() => {
                        if (!confirmation) {
                          setStep(item.num);
                        }
                      }}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[14px] transition-colors duration-200 hover:text-[#F4F2ED] disabled:cursor-default"
                    >
                      <span
                        className={`flex items-center gap-3 ${
                          isCurrent ? 'font-medium text-[#F4F2ED]' : 'text-[#A7A7A0]'
                        }`}
                      >
                        <span className="font-mono text-[12px] tabular-nums">0{item.num}</span>
                        {item.label}
                      </span>
                      {isDone && (
                        <span className="text-[12px] text-[#F4F2ED]" aria-label="Completed">
                          <Check className="h-4 w-4" strokeWidth={1.7} />
                        </span>
                      )}
                      {isCurrent && (
                        <span className="text-[12px] text-[#A7A7A0]">Current</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right interactive form surface */}
          <div className="rounded-[12px] bg-[#1C1C1C] p-6 sm:p-8 lg:col-span-8 lg:p-10">
            {confirmation ? (
              <div className="space-y-6 py-4" role="status" aria-live="polite">
                <div>
                  <p className="font-mono text-[12px] tabular-nums tracking-[0.04em] text-[#A7A7A0]">
                    Reference · {confirmation.reference}
                  </p>
                  <h3 className="type-h2 mt-2 text-[#F4F2ED]">
                    Enquiry received.
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.6] text-[#A7A7A0]">
                    {confirmation.message}
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-5 border-y border-white/12 py-6 text-[14px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[12px] text-[#A7A7A0]">Vehicle</dt>
                    <dd className="mt-1 font-medium text-[#F4F2ED]">{confirmation.summary.makeModel}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#A7A7A0]">Coverage</dt>
                    <dd className="mt-1 font-medium text-[#F4F2ED]">{confirmation.summary.coverage}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#A7A7A0]">Selected services</dt>
                    <dd className="mt-1 text-[#F4F2ED]">{confirmation.summary.services.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#A7A7A0]">Preferred timeframe</dt>
                    <dd className="mt-1 text-[#F4F2ED]">{confirmation.summary.timeline}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={resetConfigurator}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 px-6 text-[13px] font-medium text-[#F4F2ED] transition-colors hover:border-white/55"
                >
                  Submit another vehicle
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {step === 1 && (
                  <div className="space-y-7">
                    <div>
                      <p className="text-[13px] font-medium text-[#F4F2ED]">Vehicle class</p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {VEHICLE_CLASSES.map((item) => {
                          const active = vehicleClass === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setVehicleClass(item.id)}
                              className={`cursor-pointer rounded-[10px] px-5 py-4 text-left transition-colors duration-200 ${
                                active
                                  ? 'bg-[#F4F2ED] text-[#101010]'
                                  : 'bg-[#242424] text-[#F4F2ED] hover:bg-[#2C2C2C]'
                              }`}
                            >
                              <p className="text-[15px] font-medium">{item.id}</p>
                              <p
                                className={`mt-1 text-[12px] ${
                                  active ? 'text-[#52524E]' : 'text-[#A7A7A0]'
                                }`}
                              >
                                {item.hint}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-make-model"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Make &amp; model *
                        </label>
                        <input
                          id="quote-make-model"
                          type="text"
                          value={makeModel}
                          onChange={(e) => {
                            setMakeModel(e.target.value);
                            if (errors.makeModel) setErrors((p) => ({...p, makeModel: ''}));
                          }}
                          placeholder="e.g. Porsche 911 Carrera / BMW M3"
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED] placeholder:text-[#A7A7A0]/55"
                        />
                        {errors.makeModel && (
                          <p className="mt-1.5 text-[12px] text-[#F5B7B1]">{errors.makeModel}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-reg"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Registration (optional)
                        </label>
                        <input
                          id="quote-reg"
                          type="text"
                          value={registration}
                          onChange={(e) => setRegistration(e.target.value.toUpperCase())}
                          placeholder="Optional"
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 font-mono text-[15px] uppercase text-[#F4F2ED] placeholder:font-sans placeholder:normal-case placeholder:text-[#A7A7A0]/55"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-7">
                    <div>
                      <p className="text-[13px] font-medium text-[#F4F2ED]">
                        Services of interest *
                      </p>
                      <p className="mt-1 text-[12px] text-[#A7A7A0]">
                        Select one or combine multiple stages (for example, correction before ceramic coating).
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {SERVICE_OPTIONS.map((option) => {
                          const active = services.includes(option);
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => toggleService(option)}
                              aria-pressed={active}
                              className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-[10px] px-5 py-3 text-left text-[14px] font-medium transition-colors duration-200 ${
                                active
                                  ? 'bg-[#F4F2ED] text-[#101010]'
                                  : 'bg-[#242424] text-[#F4F2ED] hover:bg-[#2C2C2C]'
                              }`}
                            >
                              <span>{option}</span>
                              {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2} />}
                            </button>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p className="mt-2 text-[12px] text-[#F5B7B1]">{errors.services}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-coverage"
                        className="block text-[13px] font-medium text-[#F4F2ED]"
                      >
                        Preferred coverage level
                      </label>
                      <select
                        id="quote-coverage"
                        value={coverage}
                        onChange={(e) => setCoverage(e.target.value)}
                        className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED]"
                      >
                        {COVERAGE_OPTIONS.map((item) => (
                          <option key={item} value={item} className="bg-[#101010] text-[#F4F2ED]">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-timeline"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Preferred timeframe
                        </label>
                        <select
                          id="quote-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED]"
                        >
                          {TIMELINE_OPTIONS.map((item) => (
                            <option key={item} value={item} className="bg-[#101010] text-[#F4F2ED]">
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Full name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors((p) => ({...p, fullName: ''}));
                          }}
                          placeholder="Your name"
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED] placeholder:text-[#A7A7A0]/55"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-[12px] text-[#F5B7B1]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Email address *
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((p) => ({...p, email: ''}));
                          }}
                          placeholder="name@example.com"
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED] placeholder:text-[#A7A7A0]/55"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[12px] text-[#F5B7B1]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-[13px] font-medium text-[#F4F2ED]"
                        >
                          Phone (optional)
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((p) => ({...p, phone: ''}));
                          }}
                          placeholder="For callback preference"
                          className="mt-2 h-12 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 text-[15px] text-[#F4F2ED] placeholder:text-[#A7A7A0]/55"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-[12px] text-[#F5B7B1]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-notes"
                        className="block text-[13px] font-medium text-[#F4F2ED]"
                      >
                        Paint condition or notes (optional)
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Mention finish type (gloss/matte), swirl marks, stone chips, or delivery dates."
                        className="mt-2 w-full rounded-[8px] border border-white/15 bg-[#101010] px-4 py-3 text-[15px] text-[#F4F2ED] placeholder:text-[#A7A7A0]/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-photo"
                        className="flex cursor-pointer items-center justify-between gap-4 rounded-[8px] border border-dashed border-white/20 bg-[#101010]/70 px-4 py-3.5 text-[13px] text-[#A7A7A0] transition-colors hover:border-white/40 hover:text-[#F4F2ED]"
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Upload className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                          <span className="truncate">
                            {photoMeta
                              ? `${photoMeta.name} (${Math.round(photoMeta.byteSize / 1024)} KB)`
                              : 'Optional: attach a paint reference photo (JPG, PNG, WebP, max 5 MB)'}
                          </span>
                        </span>
                      </label>
                      <input
                        id="quote-photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                      {errors.photo && (
                        <p className="mt-1.5 text-[12px] text-[#F5B7B1]">{errors.photo}</p>
                      )}
                    </div>
                  </div>
                )}

                {serverError && (
                  <p role="alert" className="text-[13px] text-[#F5B7B1]">
                    {serverError}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 border-t border-white/12 pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev))}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[14px] font-medium text-[#A7A7A0] transition-colors hover:text-[#F4F2ED]"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
                      Back
                    </button>
                  ) : (
                    <span className="text-[12px] text-[#A7A7A0]">
                      Step 0{step} of 03
                    </span>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010] transition-colors hover:bg-white"
                    >
                      Continue
                      <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] px-8 text-[14px] font-semibold text-[#101010] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? 'Submitting...' : 'Send Quote Request'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
