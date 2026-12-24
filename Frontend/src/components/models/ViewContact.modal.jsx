
import React, { useEffect } from "react";
import {
  FiX,
  FiUser,
  FiMail,
  FiBriefcase,
  FiFileText,
  FiMessageSquare,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const ViewContactModal = ({ data, onClose }) => {
  useEffect(() => {
    if (!data) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [data, onClose]);

  if (!data) return null;

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
          {value || "-"}
        </p>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        key="contact-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[110] flex items-center justify-center bg-[#080f1f]/70 p-4 backdrop-blur-sm"
      >
        <motion.div
          key="contact-modal"
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 25 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="relative overflow-hidden bg-[#080f1f] px-6 py-6 sm:px-7">
            <div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Communication Management
                </p>

                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Contact <span className="text-orange-400">Details</span>
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Complete information about this inquiry.
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-xl border border-white/10 bg-white/10 p-2.5 text-white transition hover:border-orange-400 hover:bg-orange-500"
              >
                <FiX size={21} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="max-h-[70vh] space-y-5 overflow-y-auto p-5 sm:p-7">
            {/* Contact Information */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-5 w-1 rounded-full bg-orange-500" />
                <h3 className="font-bold text-gray-900">
                  Personal Information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <DetailItem
                  icon={FiUser}
                  label="Full Name"
                  value={data.name}
                />

                <DetailItem
                  icon={FiMail}
                  label="Email Address"
                  value={data.email}
                />

                <DetailItem
                  icon={FiBriefcase}
                  label="Department"
                  value={data.department}
                />

                <DetailItem
                  icon={FiFileText}
                  label="Project Name"
                  value={data.projectName}
                />
              </div>
            </div>

            {/* Project Details */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-5 w-1 rounded-full bg-orange-500" />
                <h3 className="font-bold text-gray-900">
                  Project Description
                </h3>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-orange-500">
                  <FiMessageSquare size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Submitted Details
                  </span>
                </div>

                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
                  {data.projectDetail ||
                    "No additional details provided."}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end border-t border-gray-100 bg-white px-5 py-4 sm:px-7">
            <button
              onClick={onClose}
              className="rounded-xl bg-[#080f1f] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ViewContactModal;
