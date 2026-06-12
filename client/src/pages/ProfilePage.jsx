import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  Sparkles,
  User,
  LogOut,
  X,
  CheckCircle,
  FileText,
  TrendingUp,
  TrendingDown,
  Star,
  Calendar,
  Plus,
  Eye,
  ArrowRight
} from "lucide-react";
import { renderResumeText } from "../utils/renderResume.jsx";

const ResultModal = ({ isOpen, onClose, item }) => {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-white/50">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-blue-500/5 to-indigo-500/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{item.originalFileName}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {item.customizedText && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <h4 className="text-lg font-bold text-slate-900">Customized Resume</h4>
              </div>
              <div className="bg-white/60 p-6 rounded-xl border border-slate-200">
                <div className="text-sm leading-relaxed text-slate-700">
                  {renderResumeText(item.customizedText)}
                </div>
              </div>
            </div>
          )}
          
          {item.aiFeedback && <FeedbackDisplay feedback={item.aiFeedback} />}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gradient-to-r from-slate-50 to-blue-50 text-right">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const FeedbackDisplay = ({ feedback }) => (
  <div className="space-y-6">
    {/* Summary */}
    {feedback.summary && (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-5 h-5 text-blue-500" />
          <h4 className="text-lg font-bold text-slate-900">Summary</h4>
        </div>
        <p className="text-slate-600 leading-relaxed bg-white/60 p-4 rounded-xl border border-slate-200">
          {feedback.summary}
        </p>
      </div>
    )}

    {/* Score */}
    {feedback.score && (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-5 h-5 text-blue-500" />
          <h4 className="text-lg font-bold text-slate-900">Overall Score</h4>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 rounded-xl shadow-lg shadow-blue-500/30 inline-block">
          <p className="text-4xl font-bold text-white">
            {feedback.score.overall}/10
          </p>
        </div>
      </div>
    )}

    {/* Pros */}
    {feedback.pros?.length > 0 && (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-green-500" />
          <h4 className="text-lg font-bold text-slate-900">Pros</h4>
        </div>
        <div className="bg-green-50/60 p-4 rounded-xl border border-green-200">
          <ul className="space-y-2">
            {feedback.pros.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}

    {/* Cons */}
    {feedback.cons?.length > 0 && (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingDown className="w-5 h-5 text-red-500" />
          <h4 className="text-lg font-bold text-slate-900">Cons</h4>
        </div>
        <div className="bg-red-50/60 p-4 rounded-xl border border-red-200">
          <ul className="space-y-2">
            {feedback.cons.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-700">
                <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}
  </div>
);

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      if (!userInfo || !userInfo.token) {
        navigate("/login");
        return;
      }
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/users/profile`,
          config
        );
        setProfile(data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
        localStorage.removeItem("userInfo");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const openModalWithItem = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-slate-600 font-semibold">Loading your profile...</p>
        </div>
      </div>
    );

  return (
    <>
      <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-40 left-20 w-80 h-80 bg-blue-400/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-40 right-20 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        <div className="relative w-[85%] max-w-screen-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="md:flex md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200 bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg shadow-blue-500/30">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
                {profile && (
                  <p className="text-slate-600 mt-1 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    Welcome back, {profile.name}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={logoutHandler}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 border border-slate-300 text-white font-semibold rounded-xl shadow-sm hover:bg-slate-50 hover:border-slate-400 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Activity History Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-blue-500" />
              <h2 className="text-2xl font-bold text-slate-900">My Activity History</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile && profile.history.length > 0 ? (
                profile.history.map((item) => (
                  <div
                    key={item._id}
                    className="group bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-500/20 border border-slate-200 hover:border-blue-400 transition-all duration-500 ease-out flex flex-col justify-between"
                  >
                    <div>
                      {/* Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full ${
                          item.customizedText
                            ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30"
                            : "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30"
                        }`}
                      >
                        {item.customizedText ? (
                          <Sparkles className="w-3 h-3" />
                        ) : (
                          <FileText className="w-3 h-3" />
                        )}
                        {item.customizedText ? "Customized Resume" : "AI Analysis"}
                      </span>

                      {/* Title */}
                      <h3 className="font-bold text-lg text-slate-900 mt-4 line-clamp-1">
                        {item.originalFileName}
                      </h3>

                      {/* Date */}
                      <p className="text-sm text-slate-500 mt-2 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => openModalWithItem(item)}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 group-hover:-translate-y-0.5"
                    >
                      <Eye className="w-4 h-4" />
                      View Result
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full bg-white p-12 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-200 text-center">
                  <div className="p-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full mx-auto mb-4">
                    <FileText className="w-12 h-12 text-blue-500 mx-auto" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">No Activity Yet</h3>
                  <p className="text-slate-500 mb-6 max-w-md">
                    Your analyzed and customized resumes will appear here. Start optimizing your resume now!
                  </p>
                  <Link
                    to="/customize"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 group-hover:-translate-y-0.5"
                  >
                    <Plus className="w-5 h-5" />
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ResultModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={selectedItem}
      />
    </>
  );
};

export default ProfilePage;