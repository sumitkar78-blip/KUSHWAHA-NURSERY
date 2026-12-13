import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Mail,
  Trash2,
  History,
} from 'lucide-react';
import { SCALE_OPTIONS, SERVICE_OPTIONS } from '../data/nurseryData';

export interface SavedInquiry {
  id: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  email: string;
  service: string;
  scale: string;
  message: string;
}

interface InquirySectionProps {
  selectedService: string;
  prefillNote: string;
  prefillToken: number;
}

const STORAGE_KEY = 'kushwaha_nursery_inquiries_v1';

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InquirySection({
  selectedService,
  prefillNote,
  prefillToken,
}: InquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [scale, setScale] = useState(SCALE_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestSubmission, setLatestSubmission] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    typeof window !== 'undefined' ? loadSavedInquiries() : []
  );
  const [showHistory, setShowHistory] = useState(false);

  // Sync pre-selected service or plant specimen from parent clicks
  useEffect(() => {
    if (prefillToken === 0) return;
    if (selectedService) {
      setService(selectedService);
    }
    if (prefillNote) {
      setMessage(prefillNote);
    }
    setLatestSubmission(null);
    setErrors({});
  }, [selectedService, prefillNote, prefillToken]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
    }

    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note on the plants, quantity, or site.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const referenceCode = `KN-${Date.now().toString().slice(-5)}`;
    const inquiry: SavedInquiry = {
      id: referenceCode,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service,
      scale,
      message: message.trim(),
    };

    const updated = [inquiry, ...savedInquiries].slice(0, 10);
    setSavedInquiries(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setLatestSubmission(inquiry);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const handleRemoveInquiry = (id: string) => {
    const updated = savedInquiries.filter((item) => item.id !== id);
    setSavedInquiries(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const inputBase =
    'w-full bg-white border rounded-sm px-3.5 py-2.5 text-[15px] text-[#15231B] placeholder:text-[#7A8A80] transition-colors duration-200 focus:outline-none focus:border-[#1B3B2B] focus-visible:ring-1 focus-visible:ring-[#1B3B2B]';

  return (
    <section
      id="inquiry"
      className="py-20 md:py-28 border-t border-[#DCE2DC] bg-[#EEF1ED]/60"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Nursery Info & Context */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[13px] font-medium text-[#8C734B] tracking-wide">
                Private & Bulk Inquiries
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#15231B]">
                Plan your garden, interior foliage, or plantation.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#4A5B50] max-w-[46ch]">
                Share your space, sunlight conditions, or approximate acreage. Our
                horticulturists respond with plant availability, acclimatization
                timelines, and site-delivery pricing.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE2DC] space-y-5 text-[14px] text-[#4A5B50]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#1B3B2B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#15231B]">Nursery Grounds</p>
                  <p className="mt-0.5">
                    Kushwaha Nursery Estate, Green Belt Road — Open for walkthroughs
                    and specimen selection.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#1B3B2B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#15231B]">Visiting Hours</p>
                  <p className="mt-0.5 tabular-nums">
                    Monday – Sunday · 7:30 AM – 6:30 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#1B3B2B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#15231B]">Consultation Desk</p>
                  <p className="mt-0.5 tabular-nums">+91 98000 00000</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#1B3B2B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#15231B]">Direct Correspondence</p>
                  <p className="mt-0.5">inquiries@kushwahanursery.com</p>
                </div>
              </div>
            </div>

            {savedInquiries.length > 0 && (
              <div className="pt-6 border-t border-[#DCE2DC]">
                <button
                  type="button"
                  onClick={() => setShowHistory((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1B3B2B] hover:text-[#132B1F] transition-colors cursor-pointer"
                >
                  <History className="w-4 h-4" />
                  <span>
                    {showHistory ? 'Hide' : 'View'} your recent inquiries (
                    <span className="tabular-nums">{savedInquiries.length}</span>)
                  </span>
                </button>

                {showHistory && (
                  <div className="mt-4 divide-y divide-[#DCE2DC] border-t border-b border-[#DCE2DC]">
                    {savedInquiries.map((item) => (
                      <div
                        key={item.id}
                        className="py-3.5 flex items-start justify-between gap-4 text-[13px]"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-[#15231B] font-medium">
                            <span className="tabular-nums">{item.id}</span>
                            <span aria-hidden="true" className="text-[#8C734B]">
                              ·
                            </span>
                            <span className="truncate">{item.service}</span>
                          </div>
                          <p className="text-[#4A5B50] truncate">{item.message}</p>
                          <p className="text-[12px] text-[#66766C]">
                            {item.submittedAt} · {item.scale}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveInquiry(item.id)}
                          aria-label={`Remove inquiry ${item.id}`}
                          className="p-1.5 text-[#66766C] hover:text-[#991B1B] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-sm p-6 sm:p-8 md:p-10">
            {latestSubmission ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1B3B2B] mt-0.5 shrink-0" />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-3xl font-medium text-[#15231B]">
                      Inquiry received
                    </h3>
                    <p className="text-[15px] text-[#4A5B50] leading-relaxed">
                      Thank you,{' '}
                      <span className="text-[#15231B] font-medium">
                        {latestSubmission.fullName}
                      </span>
                      . Your request has been saved under reference{' '}
                      <span className="font-medium text-[#15231B] tabular-nums">
                        {latestSubmission.id}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-t border-b border-[#DCE2DC] text-[14px]">
                  <div>
                    <dt className="text-[#66766C]">Service</dt>
                    <dd className="text-[#15231B] font-medium mt-0.5">
                      {latestSubmission.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#66766C]">Property Scale</dt>
                    <dd className="text-[#15231B] font-medium mt-0.5">
                      {latestSubmission.scale}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#66766C]">Contact Number</dt>
                    <dd className="text-[#15231B] font-medium mt-0.5 tabular-nums">
                      {latestSubmission.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#66766C]">Submitted On</dt>
                    <dd className="text-[#15231B] font-medium mt-0.5 tabular-nums">
                      {latestSubmission.submittedAt}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#66766C]">Requirement Note</dt>
                    <dd className="text-[#15231B] mt-1 leading-relaxed">
                      {latestSubmission.message}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setLatestSubmission(null)}
                    className="px-6 py-2.5 text-[14px] font-medium text-[#F6F7F5] bg-[#1B3B2B] hover:bg-[#132B1F] rounded-sm transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                  <span className="text-[13px] text-[#66766C]">
                    Our team typically responds within one business day.
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#15231B]">
                    Send an Inquiry
                  </h3>
                  <p className="text-[14px] text-[#4A5B50]">
                    Fields marked with * are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-[13px] font-medium text-[#15231B]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      placeholder="e.g., Aarav Sharma"
                      className={`${inputBase} ${
                        errors.fullName ? 'border-[#991B1B]' : 'border-[#DCE2DC]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="flex items-center gap-1.5 text-[12px] text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block text-[13px] font-medium text-[#15231B]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="e.g., +91 98765 43210"
                      className={`${inputBase} tabular-nums ${
                        errors.phone ? 'border-[#991B1B]' : 'border-[#DCE2DC]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="flex items-center gap-1.5 text-[12px] text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-medium text-[#15231B]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className={`${inputBase} ${
                        errors.email ? 'border-[#991B1B]' : 'border-[#DCE2DC]'
                      }`}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-[12px] text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="service"
                      className="block text-[13px] font-medium text-[#15231B]"
                    >
                      Service Type
                    </label>
                    <select
                      id="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`${inputBase} border-[#DCE2DC]`}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[13px] font-medium text-[#15231B]">
                    Property Scale
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SCALE_OPTIONS.map((option) => {
                      const active = scale === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScale(option)}
                          className={`px-3 py-2 text-[12px] font-medium rounded-sm border transition-colors duration-200 cursor-pointer text-center ${
                            active
                              ? 'bg-[#1B3B2B] text-[#F6F7F5] border-[#1B3B2B]'
                              : 'bg-white text-[#4A5B50] border-[#DCE2DC] hover:border-[#1B3B2B] hover:text-[#15231B]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-medium text-[#15231B]"
                  >
                    Plants, Quantity & Site Details *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Tell us which indoor plants, flowering varieties, or plantation trees you are looking for, along with your preferred timeline."
                    className={`${inputBase} resize-y min-h-[110px] ${
                      errors.message ? 'border-[#991B1B]' : 'border-[#DCE2DC]'
                    }`}
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1.5 text-[12px] text-[#991B1B]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3 text-[14px] font-medium text-[#F6F7F5] bg-[#1B3B2B] hover:bg-[#132B1F] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
                  >
                    Submit Inquiry
                  </button>
                  <p className="text-[12px] text-[#66766C]">
                    Your inquiry is saved locally for your reference.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
