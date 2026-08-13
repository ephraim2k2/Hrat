import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react'; // Or your icon library of choice
import './makeComplaintModal.css';

/**
 * MakeComplaintModal
 * @param {boolean} open - Whether the modal is visible
 * @param {function} onClose - Callback triggered when backdrop or close button is clicked
 * @param {string} title - Optional title (defaults to "Make a Complaint")
 * @param {string} subtitle - Optional subtitle
 * @param {React.ReactNode} children - Your form/wizard content
 */
export default function MakeComplaintModal({
  open,
  onClose,
  title = "Make a Complaint",
  subtitle = "Fill in the details below to submit a complaint.",
  headerActions,
  children
}) {
  if (!open) return null;

  return createPortal(
    <div
      className="modal-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
      role="dialog"
      aria-modal="true"
    >
      <div className="wizard-modal-container">
        {/* Modal Header */}
        <div className="wizard-modal-header">
          <div className="wizard-modal-header-text">
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>

          <div className="modal-header-actions">
            {headerActions}
            <button
              type="button"
              className="wizard-modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="wizard-modal-body">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
