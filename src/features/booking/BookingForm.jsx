import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import {
  BOOKING_SERVICES,
  BOOKING_TIME_SLOTS,
  CAR_TYPES,
} from '../../data/siteContent';
import { buildWhatsAppUrl } from '../../data/siteConfig';
import { Button } from '../../components/Button';
import { Input, Label, Select } from '../../components/ui/FormControls';

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

/**
 * Validated frontend booking form with demo confirmation state
 * and WhatsApp click-to-chat handoff (no database storage claimed).
 */
export function BookingForm({ selectedService }) {
  const todayIso = getTodayIso();

  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    carType: CAR_TYPES[1],
    service: selectedService || BOOKING_SERVICES[1],
    preferredDate: '',
    preferredTime: BOOKING_TIME_SLOTS[0],
  });

  const [errors, setErrors] = useState({});
  const [submittedBooking, setSubmittedBooking] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmittedBooking(null);
    }
  }, [selectedService]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name (at least 2 characters).';
    }

    const digits = formData.phoneNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phoneNumber = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.carType) {
      nextErrors.carType = 'Please select your car type.';
    }

    if (!formData.service) {
      nextErrors.service = 'Please choose a service or package.';
    }

    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (formData.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please choose today or an upcoming date.';
    }

    if (!formData.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }

    return nextErrors;
  };

  const buildBookingWhatsAppText = (booking) =>
    [
      'Hello AURA AUTO CARE, I would like to request a booking:',
      `• Name: ${booking.customerName.trim()}`,
      `• Phone: ${booking.phoneNumber.trim()}`,
      `• Car Type: ${booking.carType}`,
      `• Service: ${booking.service}`,
      `• Preferred Date: ${booking.preferredDate}`,
      `• Preferred Time: ${booking.preferredTime}`,
    ].join('\n');

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedBooking({ ...formData });
  };

  if (submittedBooking) {
    const waHref = buildWhatsAppUrl(buildBookingWhatsAppText(submittedBooking));

    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[rgba(245,197,24,0.45)] bg-[var(--panel)] rounded-[var(--radius-card)] p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] bg-[rgba(245,197,24,0.14)] text-[var(--aura)] border border-[rgba(245,197,24,0.4)]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[var(--chrome)]">
              Booking Request Ready
            </h3>
            <p className="mt-1 text-sm text-[var(--steel)]">
              Review your booking summary below and send it directly to our WhatsApp desk.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-b border-[var(--line)] py-4 text-sm">
          <div>
            <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
              Customer
            </dt>
            <dd className="mt-0.5 text-[var(--chrome)] font-medium">
              {submittedBooking.customerName}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
              Phone
            </dt>
            <dd className="mt-0.5 text-[var(--chrome)] font-medium">
              {submittedBooking.phoneNumber}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
              Vehicle &amp; Service
            </dt>
            <dd className="mt-0.5 text-[var(--aura)] font-medium">
              {submittedBooking.carType} — {submittedBooking.service}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[11px] uppercase tracking-[0.14em] text-[var(--steel)]">
              Preferred Slot
            </dt>
            <dd className="mt-0.5 text-[var(--chrome)] font-medium">
              {submittedBooking.preferredDate} at {submittedBooking.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button href={waHref} external variant="primary" size="lg" className="w-full sm:w-auto">
            <WhatsAppIcon className="h-4 w-4" />
            Send on WhatsApp
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => setSubmittedBooking(null)}
            className="w-full sm:w-auto"
          >
            Edit Details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-[var(--line)] bg-[var(--panel)] rounded-[var(--radius-card)] p-5 sm:p-7 lg:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* 1. Customer Name */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-name">Customer Name</Label>
          <Input
            id="booking-name"
            name="customerName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={formData.customerName}
            onChange={handleChange('customerName')}
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? 'booking-name-error' : undefined}
            className="text-base sm:text-sm"
          />
          {errors.customerName && (
            <p id="booking-name-error" role="alert" className="text-xs text-red-400">
              {errors.customerName}
            </p>
          )}
        </div>

        {/* 2. Phone Number */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-phone">Phone Number</Label>
          <Input
            id="booking-phone"
            name="phoneNumber"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={formData.phoneNumber}
            onChange={handleChange('phoneNumber')}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? 'booking-phone-error' : undefined}
            className="text-base sm:text-sm"
          />
          {errors.phoneNumber && (
            <p id="booking-phone-error" role="alert" className="text-xs text-red-400">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        {/* 3. Car Type */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-car-type">Car Type</Label>
          <Select
            id="booking-car-type"
            name="carType"
            value={formData.carType}
            onChange={handleChange('carType')}
            aria-invalid={Boolean(errors.carType)}
            className="text-base sm:text-sm"
          >
            {CAR_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[var(--panel-2)]">
                {type}
              </option>
            ))}
          </Select>
        </div>

        {/* 4. Selected Service */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-service">Selected Service</Label>
          <Select
            id="booking-service"
            name="service"
            value={formData.service}
            onChange={handleChange('service')}
            aria-invalid={Boolean(errors.service)}
            className="text-base sm:text-sm"
          >
            {BOOKING_SERVICES.map((srv) => (
              <option key={srv} value={srv} className="bg-[var(--panel-2)]">
                {srv}
              </option>
            ))}
          </Select>
        </div>

        {/* 5. Preferred Date */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-date">Preferred Date</Label>
          <Input
            id="booking-date"
            name="preferredDate"
            type="date"
            min={todayIso}
            value={formData.preferredDate}
            onChange={handleChange('preferredDate')}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
            className="text-base sm:text-sm"
          />
          {errors.preferredDate && (
            <p id="booking-date-error" role="alert" className="text-xs text-red-400">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* 6. Preferred Time */}
        <div className="space-y-1.5">
          <Label htmlFor="booking-time">Preferred Time</Label>
          <Select
            id="booking-time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange('preferredTime')}
            aria-invalid={Boolean(errors.preferredTime)}
            className="text-base sm:text-sm"
          >
            {BOOKING_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot} className="bg-[var(--panel-2)]">
                {slot}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--line)]">
        <p className="text-xs text-[var(--steel)]">
          Quick booking request — confirm your preferred bay slot directly on WhatsApp.
        </p>

        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto shrink-0">
          Confirm Booking
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}

export default BookingForm;
