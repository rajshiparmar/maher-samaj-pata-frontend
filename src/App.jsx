import React, { useState, useEffect } from "react";
import { ROLE_META } from "./constants/roles.js";
import { apiRequest } from "./services/api.js";
import Header from "./components/Header.jsx";
import BottomNav from "./components/BottomNav.jsx";
import NoticeModal from "./components/NoticeModal.jsx";
import HomePage from "./pages/HomePage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import MembersPage from "./pages/MembersPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [toast, setToast] = useState(null);
  const [showNoticeModal, setShowNoticeModal] = useState(false);

  const [jwtToken, setJwtToken] = useState(
    () => localStorage.getItem("msb_jwt_token") || ""
  );
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("msb_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [notices, setNotices] = useState([]);
  const [members, setMembers] = useState([]);
  const [bookings, setBookings] = useState([]);

  const isLoggedIn = Boolean(currentUser);
  const currentRole = currentUser?.role || null;
  const canViewSensitiveDetails =
    currentRole === "MEMBER" ||
    currentRole === "COMMITTEE" ||
    currentRole === "ADMIN";
  const roleMeta = currentRole
    ? ROLE_META[currentRole] || ROLE_META.NORMAL
    : null;

  const notify = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    if (!isLoggedIn && (activeTab === "booking" || activeTab === "members")) {
      setActiveTab("home");
    }
  }, [isLoggedIn, activeTab]);

  const fetchAllCommunityData = async () => {
    try {
      const noticesRes = await apiRequest("/notices", {}, jwtToken);
      setNotices(noticesRes);
      if (isLoggedIn) {
        const [bookingsRes, membersRes] = await Promise.all([
          apiRequest("/bookings", {}, jwtToken),
          apiRequest("/members", {}, jwtToken),
        ]);
        setBookings(bookingsRes);
        setMembers(membersRes);
      } else {
        setBookings([]);
        setMembers([]);
      }
    } catch {
      // Backend offline
    }
  };

  useEffect(() => {
    fetchAllCommunityData();
  }, [jwtToken, isLoggedIn]);

  const handleLogin = async (loginForm) => {
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(loginForm),
      });
      localStorage.setItem("msb_jwt_token", data.token);
      localStorage.setItem("msb_user", JSON.stringify(data.user));
      setJwtToken(data.token);
      setCurrentUser(data.user);
      notify("સ્વાગત છે, " + data.user.name, "success");
      return true;
    } catch (err) {
      notify(err.message || "મોબાઈલ નંબર અથવા પાસવર્ડ ખોટો છે.", "error");
      return false;
    }
  };

  const handleRegister = async (payload) => {
    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      localStorage.setItem("msb_jwt_token", data.token);
      localStorage.setItem("msb_user", JSON.stringify(data.user));
      setJwtToken(data.token);
      setCurrentUser(data.user);
      notify(
        'અભિનંદન! તમારું રજીસ્ટ્રેશન "સામાન્ય સભ્ય" તરીકે સફળ થયું છે.',
        "success"
      );
      return true;
    } catch (err) {
      notify(err.message || "રજીસ્ટ્રેશનમાં ભૂલ આવી.", "error");
      return false;
    }
  };

  const handleSendOtp = async (payload) => {
    try {
      const res = await apiRequest("/auth/send-reset-otp", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      notify(
        res.message ||
          "તમારા રજિસ્ટર્ડ મોબાઈલ પર ૬ અંકનો OTP મોકલવામાં આવ્યો છે.",
        "success"
      );
      return res;
    } catch (err) {
      notify(err.message || "OTP મોકલવામાં ભૂલ આવી.", "error");
      return null;
    }
  };

  const handleResetPasswordOtp = async (payload) => {
    try {
      await apiRequest("/auth/reset-password-otp", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      notify(
        "OTP ચકાસણી સફળ! પાસવર્ડ બદલાઈ ગયો છે. હવે નવા પાસવર્ડથી લૉગિન કરો.",
        "success"
      );
      return true;
    } catch (err) {
      notify(err.message || "પાસવર્ડ રીસેટ કરવામાં ભૂલ આવી.", "error");
      return false;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("msb_jwt_token");
    localStorage.removeItem("msb_user");
    setJwtToken("");
    setCurrentUser(null);
    setBookings([]);
    setMembers([]);
    setActiveTab("home");
    notify("તમે સફળતાપૂર્વક લોગઆઉટ થયા છો.", "info");
  };

  const handleCreateBooking = async (bookingForm) => {
    try {
      const created = await apiRequest(
        "/bookings",
        { method: "POST", body: JSON.stringify(bookingForm) },
        jwtToken
      );
      setBookings((prev) => [created, ...prev]);
      notify("તમારી બુકિંગ અરજી સફળતાપૂર્વક મોકલાઈ ગઈ છે!", "success");
      return true;
    } catch (err) {
      notify(err.message || "બુકિંગ મોકલવામાં ભૂલ આવી.", "error");
      return false;
    }
  };

  const handleBookingStatusUpdate = async (bookingId, status) => {
    try {
      const updated = await apiRequest(
        "/bookings/" + bookingId + "/status",
        { method: "PATCH", body: JSON.stringify({ status }) },
        jwtToken
      );
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? updated : b))
      );
      notify(
        status === "APPROVED"
          ? "બુકિંગ મંજૂર કરવામાં આવ્યું છે."
          : "બુકિંગ નામંજૂર કરવામાં આવ્યું છે.",
        status === "APPROVED" ? "success" : "info"
      );
    } catch (err) {
      notify(err.message || "બુકિંગ સ્થિતિ બદલવામાં ભૂલ આવી.", "error");
    }
  };

  const handleUpdateBooking = async (bookingId, payload) => {
    try {
      const updated = await apiRequest(
        "/bookings/" + bookingId,
        { method: "PUT", body: JSON.stringify(payload) },
        jwtToken
      );
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? updated : b))
      );
      notify("બુકિંગની વિગતો સફળતાપૂર્વક અપડેટ થઈ ગઈ છે!", "success");
      return true;
    } catch (err) {
      notify(err.message || "બુકિંગ અપડેટ કરવામાં ભૂલ આવી.", "error");
      return false;
    }
  };

  const handleAddNotice = async (noticeForm) => {
    try {
      const saved = await apiRequest(
        "/notices",
        { method: "POST", body: JSON.stringify(noticeForm) },
        jwtToken
      );
      setNotices((prev) => [saved, ...prev]);
      notify("નવી સૂચના સફળતાપૂર્વક પ્રકાશિત થઈ ગઈ છે!", "success");
      return true;
    } catch (err) {
      notify(err.message || "સૂચના ઉમેરવામાં ભૂલ આવી.", "error");
      return false;
    }
  };

  const handleDeleteNotice = async (id) => {
    try {
      await apiRequest("/notices/" + id, { method: "DELETE" }, jwtToken);
      setNotices((prev) => prev.filter((n) => n.id !== id));
      notify("સૂચના દૂર કરવામાં આવી છે.", "info");
    } catch (err) {
      notify(err.message || "સૂચના દૂર કરવામાં ભૂલ આવી.", "error");
    }
  };

  const handleMemberRoleChange = async (targetMember, newRole) => {
    try {
      const updatedUser = await apiRequest(
        "/admin/users/" + targetMember.id + "/role",
        { method: "PATCH", body: JSON.stringify({ role: newRole }) },
        jwtToken
      );
      setMembers((prev) =>
        prev.map((m) => (m.id === targetMember.id ? updatedUser : m))
      );
      if (currentUser && currentUser.id === targetMember.id) {
        setCurrentUser(updatedUser);
        localStorage.setItem("msb_user", JSON.stringify(updatedUser));
      }
      notify(
        targetMember.name +
          ' નો હોદ્દો "' +
          ROLE_META[newRole].label +
          '" કરવામાં આવ્યો છે.',
        "success"
      );
    } catch (err) {
      notify(err.message || "હોદ્દો બદલવામાં ભૂલ આવી.", "error");
    }
  };

  return (
    <div
      className="min-h-screen text-[#1C222B] flex flex-col items-center font-sans bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/maher samaj background.png')" }}
    >
      <div className="fixed inset-0 bg-[#13171E]/35 backdrop-blur-[1px] pointer-events-none z-0" />

      <div className="w-full max-w-md min-h-screen bg-[#FBF8F1]/90 backdrop-blur-md shadow-2xl relative z-10 flex flex-col border-x border-[#D49A3A]/35">
        <Header
          isLoggedIn={isLoggedIn}
          roleMeta={roleMeta}
          onLogoClick={() => setActiveTab("home")}
          onProfileClick={() => setActiveTab("profile")}
        />

        {toast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm">
            <div
              className={
                "px-4 py-3 rounded-xl shadow-xl text-xs font-bold border " +
                (toast.type === "success"
                  ? "bg-emerald-900 text-emerald-50 border-emerald-500"
                  : toast.type === "error"
                  ? "bg-rose-900 text-rose-50 border-rose-500"
                  : "bg-[#1C222B] text-[#FBF8F1] border-[#D49A3A]")
              }
            >
              {toast.message}
            </div>
          </div>
        )}

        <main className="flex-1 pb-24 overflow-y-auto">
          {activeTab === "home" && (
            <HomePage
              notices={notices}
              currentRole={currentRole}
              onOpenNoticeModal={() => setShowNoticeModal(true)}
              onDeleteNotice={handleDeleteNotice}
            />
          )}

          {activeTab === "booking" && isLoggedIn && (
            <BookingPage
              bookings={bookings}
              currentRole={currentRole}
              onCreateBooking={handleCreateBooking}
              onUpdateStatus={handleBookingStatusUpdate}
              onUpdateBooking={handleUpdateBooking}
            />
          )}

          {activeTab === "members" && isLoggedIn && (
            <MembersPage
              members={members}
              currentRole={currentRole}
              canViewSensitiveDetails={canViewSensitiveDetails}
              onRoleChange={handleMemberRoleChange}
            />
          )}

          {activeTab === "profile" && (
            <ProfilePage
              currentUser={currentUser}
              currentRole={currentRole}
              roleMeta={roleMeta}
              members={members}
              notify={notify}
              onLogin={handleLogin}
              onRegister={handleRegister}
              onSendOtp={handleSendOtp}
              onResetPasswordOtp={handleResetPasswordOtp}
              onLogout={handleLogout}
              onRoleChange={handleMemberRoleChange}
            />
          )}
        </main>

        <BottomNav
          isLoggedIn={isLoggedIn}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <NoticeModal
          isOpen={showNoticeModal}
          onClose={() => setShowNoticeModal(false)}
          onSubmit={handleAddNotice}
        />
      </div>
    </div>
  );
}
