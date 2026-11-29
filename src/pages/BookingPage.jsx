import React, { useState } from "react";
import {
  CalendarCheck,
  Send,
  ListChecks,
  Calendar,
  Check,
  X,
  Pencil,
} from "lucide-react";
import { toGujaratiDigits } from "../utils/formatters.js";

export default function BookingPage({
  bookings,
  currentRole,
  onCreateBooking,
  onUpdateStatus,
  onUpdateBooking,
}) {
  const isNormalUser = currentRole === "NORMAL";

  const [bookingForm, setBookingForm] = useState({
    startDate: "",
    startTime: "09:00",
    startPeriod: "AM",
    endDate: "",
    endTime: "05:00",
    endPeriod: "PM",
    eventType: "લગ્ન પ્રસંગ",
    guests: 250,
    notes: "",
  });

  const [editingBooking, setEditingBooking] = useState(null);

  const openEditModal = (b) => {
    const startParts = (b.startDateTime || "").split(" ");
    const endParts = (b.endDateTime || "").split(" ");
    setEditingBooking({
      id: b.id,
      startDate: startParts[0] || "",
      startTime: startParts[1] || "09:00",
      startPeriod: startParts[2] || "AM",
      endDate: endParts[0] || "",
      endTime: endParts[1] || "05:00",
      endPeriod: endParts[2] || "PM",
      eventType: b.eventType || "લગ્ન પ્રસંગ",
      guests: b.guests || 250,
      notes: b.notes || "",
      status: b.status || "PENDING",
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingBooking) return;

    const formattedStart = `${editingBooking.startDate} ${editingBooking.startTime} ${editingBooking.startPeriod}`;
    const formattedEnd = `${editingBooking.endDate} ${editingBooking.endTime} ${editingBooking.endPeriod}`;

    const ok = await onUpdateBooking(editingBooking.id, {
      eventType: editingBooking.eventType,
      eventDate: `${formattedStart} થી ${formattedEnd}`,
      startDateTime: formattedStart,
      endDateTime: formattedEnd,
      guests: Number(editingBooking.guests),
      notes: editingBooking.notes,
      status: editingBooking.status,
    });

    if (ok) {
      setEditingBooking(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedStart = `${bookingForm.startDate} ${bookingForm.startTime} ${bookingForm.startPeriod}`;
    const formattedEnd = `${bookingForm.endDate} ${bookingForm.endTime} ${bookingForm.endPeriod}`;

    const ok = await onCreateBooking({
      ...bookingForm,
      eventDate: `${formattedStart} થી ${formattedEnd}`,
      startDateTime: formattedStart,
      endDateTime: formattedEnd,
    });

    if (ok) {
      setBookingForm({
        startDate: "",
        startTime: "09:00",
        startPeriod: "AM",
        endDate: "",
        endTime: "05:00",
        endPeriod: "PM",
        eventType: "લગ્ન પ્રસંગ",
        guests: 250,
        notes: "",
      });
    }
  };

  return (
    <div className="px-4 pt-4">
      <div className="mb-3">
        <h2 className="text-lg font-extrabold">ભવન બુકિંગ</h2>
        <p className="text-xs text-[#252D3A]/70">
          લગ્ન, સગાઈ, બેસણું કે સામાજિક પ્રસંગ માટે અરજી કરો
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white/95 rounded-2xl p-4 shadow-sm border border-[#E5D8C3] mb-5 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-[#F3ECE0] pb-2">
          <h3 className="text-sm font-extrabold flex items-center gap-1.5">
            <CalendarCheck className="w-4 h-4 text-[#B67F24]" />
            નવી બુકિંગ અરજી ફોર્મ
          </h3>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F3ECE0]">
            ઓનલાઇન અરજી
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-xs font-bold mb-1">
              પ્રસંગનો પ્રકાર *
            </label>
            <select
              value={bookingForm.eventType}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, eventType: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
            >
              <option value="લગ્ન પ્રસંગ">લગ્ન પ્રસંગ</option>
              <option value="સગાઈ">સગાઈ</option>
              <option value="બેસણું">બેસણું</option>
              <option value="પ્રસાદી / સમૂહ ભોજન">પ્રસાદી / સમૂહ ભોજન</option>
              <option value="સામાજિક સભા / મીટિંગ">સામાજિક સભા / મીટિંગ</option>
              <option value="શૈક્ષણિક કાર્યક્રમ">શૈક્ષણિક કાર્યક્રમ</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">
              અંદાજિત મહેમાનો
            </label>
            <input
              type="number"
              min="10"
              max="2000"
              value={bookingForm.guests}
              onChange={(e) =>
                setBookingForm({
                  ...bookingForm,
                  guests: Number(e.target.value),
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
            />
          </div>
        </div>

        {/* Start Date & Time (AM/PM) */}
        <div>
          <label className="block text-xs font-bold mb-1">
            શરૂ થવાની તારીખ અને સમય *
          </label>
          <div className="grid grid-cols-12 gap-1.5">
            <input
              type="date"
              required
              value={bookingForm.startDate}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, startDate: e.target.value })
              }
              className="col-span-5 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
            />
            <input
              type="text"
              required
              placeholder="09:00"
              pattern="^(0?[1-9]|1[0-2]):[0-5][0-9]$"
              value={bookingForm.startTime}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, startTime: e.target.value })
              }
              className="col-span-4 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold text-center"
            />
            <select
              value={bookingForm.startPeriod}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, startPeriod: e.target.value })
              }
              className="col-span-3 px-2 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-bold"
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>

        {/* End Date & Time (AM/PM) */}
        <div>
          <label className="block text-xs font-bold mb-1">
            પૂર્ણ થવાની તારીખ અને સમય *
          </label>
          <div className="grid grid-cols-12 gap-1.5">
            <input
              type="date"
              required
              min={bookingForm.startDate || undefined}
              value={bookingForm.endDate}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, endDate: e.target.value })
              }
              className="col-span-5 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
            />
            <input
              type="text"
              required
              placeholder="05:00"
              pattern="^(0?[1-9]|1[0-2]):[0-5][0-9]$"
              value={bookingForm.endTime}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, endTime: e.target.value })
              }
              className="col-span-4 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold text-center"
            />
            <select
              value={bookingForm.endPeriod}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, endPeriod: e.target.value })
              }
              className="col-span-3 px-2 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-bold"
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">
            વિશેષ નોંધ / વિગત
          </label>
          <input
            type="text"
            placeholder="પ્રસંગ અંગે કોઈ ખાસ વિગત હોય તો લખો..."
            value={bookingForm.notes}
            onChange={(e) =>
              setBookingForm({ ...bookingForm, notes: e.target.value })
            }
            className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          બુકિંગ અરજી મોકલો
        </button>
      </form>

      <h3 className="text-sm font-extrabold mb-2.5 flex items-center gap-1.5">
        <ListChecks className="w-4 h-4 text-[#B67F24]" />
        {isNormalUser ? "બુક થયેલ તારીખો" : "બુકિંગ યાદી અને સ્થિતિ"}
      </h3>

      {bookings.length === 0 ? (
        <div className="bg-white/95 rounded-2xl p-6 text-center text-xs text-[#252D3A]/60 border border-[#E5D8C3]">
          હજુ સુધી કોઈ બુકિંગ નોંધાયેલ નથી.
        </div>
      ) : (
        <div className="space-y-3 pb-4">
          {bookings.map((b) => {
            const startDisplay = b.startDateTime || b.eventDate || "";
            const endDisplay = b.endDateTime || "";
            const fullRange = endDisplay
              ? `${toGujaratiDigits(startDisplay)} થી ${toGujaratiDigits(
                  endDisplay
                )}`
              : toGujaratiDigits(startDisplay);

            return isNormalUser ? (
              <div
                key={b.id}
                className="bg-white/95 rounded-2xl p-3.5 border border-[#E5D8C3] shadow-sm flex items-center justify-between gap-2"
              >
                <div className="space-y-0.5 text-xs font-extrabold text-[#1C222B]">
                  <div className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#8F6118]" />
                    <span>શરૂ: {toGujaratiDigits(startDisplay)}</span>
                  </div>
                  {endDisplay && (
                    <p className="pl-5 text-[11px] font-bold text-[#252D3A]/80">
                      પૂર્ણ: {toGujaratiDigits(endDisplay)}
                    </p>
                  )}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F3ECE0] text-[#8F6118] shrink-0">
                  બુક થયેલ
                </span>
              </div>
            ) : (
              <div
                key={b.id}
                className="bg-white/95 rounded-2xl p-3.5 border border-[#E5D8C3] shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={
                        "inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold border mb-1 " +
                        (b.status === "APPROVED"
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : b.status === "REJECTED"
                          ? "bg-rose-100 text-rose-800 border-rose-300"
                          : "bg-amber-100 text-amber-800 border-amber-300")
                      }
                    >
                      {b.status === "APPROVED"
                        ? "મંજૂર (APPROVED)"
                        : b.status === "REJECTED"
                        ? "નામંજૂર (REJECTED)"
                        : "મંજૂરી બાકી (PENDING)"}
                    </span>
                    <h4 className="text-sm font-extrabold">{b.eventType}</h4>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3ECE0] text-[11px] font-extrabold text-right">
                    <Calendar className="w-3.5 h-3.5 text-[#8F6118] shrink-0" />
                    <span>{fullRange}</span>
                  </span>
                </div>

                <div className="mt-2 space-y-1 text-xs">
                  <p>
                    <span className="text-[#252D3A]/60">શરૂ થવાનો સમય:</span>{" "}
                    <strong>{toGujaratiDigits(startDisplay)}</strong>
                  </p>
                  {endDisplay && (
                    <p>
                      <span className="text-[#252D3A]/60">
                        પૂર્ણ થવાનો સમય:
                      </span>{" "}
                      <strong>{toGujaratiDigits(endDisplay)}</strong>
                    </p>
                  )}
                  <p>
                    <span className="text-[#252D3A]/60">અરજદાર:</span>{" "}
                    <strong>{b.userName}</strong>{" "}
                    {b.userPhone ? "(" + b.userPhone + ")" : ""}
                  </p>
                  {b.guests && (
                    <p>
                      <span className="text-[#252D3A]/60">મહેમાનો:</span>{" "}
                      <strong>
                        અંદાજે {toGujaratiDigits(b.guests)} વ્યક્તિ
                      </strong>
                    </p>
                  )}
                  {b.notes && (
                    <p className="text-[11px] text-[#252D3A]/75 italic">
                      "{b.notes}"
                    </p>
                  )}
                </div>

                {currentRole === "ADMIN" && (
                  <div className="mt-3 pt-2.5 border-t border-[#F3ECE0] flex items-center gap-2">
                    {b.status === "PENDING" && (
                      <>
                        <button
                          onClick={() => onUpdateStatus(b.id, "APPROVED")}
                          className="flex-1 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> મંજૂર કરો
                        </button>
                        <button
                          onClick={() => onUpdateStatus(b.id, "REJECTED")}
                          className="flex-1 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> નામંજૂર
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => openEditModal(b)}
                      className="flex-1 py-1.5 rounded-lg bg-[#1C222B] text-[#F3D299] text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Pencil className="w-3.5 h-3.5" /> વિગત અપડેટ કરો
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {editingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-2xl p-4 border border-[#E5D8C3] shadow-2xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#F3ECE0]">
              <h3 className="text-sm font-extrabold">બુકિંગ વિગત અપડેટ કરો</h3>
              <button type="button" onClick={() => setEditingBooking(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    પ્રસંગનો પ્રકાર *
                  </label>
                  <select
                    value={editingBooking.eventType}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        eventType: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
                  >
                    <option value="લગ્ન પ્રસંગ">લગ્ન પ્રસંગ</option>
                    <option value="સગાઈ">સગાઈ</option>
                    <option value="બેસણું">બેસણું</option>
                    <option value="પ્રસાદી / સમૂહ ભોજન">
                      પ્રસાદી / સમૂહ ભોજન
                    </option>
                    <option value="સામાજિક સભા / મીટિંગ">
                      સામાજિક સભા / મીટિંગ
                    </option>
                    <option value="શૈક્ષણિક કાર્યક્રમ">
                      શૈક્ષણિક કાર્યક્રમ
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    અંદાજિત મહેમાનો
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    value={editingBooking.guests}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        guests: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  શરૂ થવાની તારીખ અને સમય *
                </label>
                <div className="grid grid-cols-12 gap-1.5">
                  <input
                    type="date"
                    required
                    value={editingBooking.startDate}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        startDate: e.target.value,
                      })
                    }
                    className="col-span-5 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
                  />
                  <input
                    type="text"
                    required
                    pattern="^(0?[1-9]|1[0-2]):[0-5][0-9]$"
                    value={editingBooking.startTime}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        startTime: e.target.value,
                      })
                    }
                    className="col-span-4 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold text-center"
                  />
                  <select
                    value={editingBooking.startPeriod}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        startPeriod: e.target.value,
                      })
                    }
                    className="col-span-3 px-2 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-bold"
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  પૂર્ણ થવાની તારીખ અને સમય *
                </label>
                <div className="grid grid-cols-12 gap-1.5">
                  <input
                    type="date"
                    required
                    min={editingBooking.startDate || undefined}
                    value={editingBooking.endDate}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        endDate: e.target.value,
                      })
                    }
                    className="col-span-5 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold"
                  />
                  <input
                    type="text"
                    required
                    pattern="^(0?[1-9]|1[0-2]):[0-5][0-9]$"
                    value={editingBooking.endTime}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        endTime: e.target.value,
                      })
                    }
                    className="col-span-4 px-2.5 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-semibold text-center"
                  />
                  <select
                    value={editingBooking.endPeriod}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        endPeriod: e.target.value,
                      })
                    }
                    className="col-span-3 px-2 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-bold"
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  બુકિંગ સ્થિતિ
                </label>
                <select
                  value={editingBooking.status}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      status: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs font-bold"
                >
                  <option value="PENDING">મંજૂરી બાકી (PENDING)</option>
                  <option value="APPROVED">મંજૂર (APPROVED)</option>
                  <option value="REJECTED">નામંજૂર (REJECTED)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  વિશેષ નોંધ / વિગત
                </label>
                <input
                  type="text"
                  value={editingBooking.notes}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      notes: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E5D8C3] bg-[#FDFBF7] text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D49A3A] to-[#B67F24] text-[#13171E] font-extrabold text-xs shadow-md"
              >
                ફેરફાર સેવ કરો
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
