import React from 'react';
import { TASK_STATUS, TASK_STATUS_LABELS } from '../../utils/constants.js';

const STATUS_STYLES = {
  [TASK_STATUS.TODO]: 'bg-memphis-yellow text-black',
  [TASK_STATUS.IN_PROGRESS]: 'bg-memphis-blue text-white',
  [TASK_STATUS.DONE]: 'bg-memphis-green text-black',
};

const Badge = ({ status, className = '' }) => (
  <span
    className={`inline-block px-2 py-0.5 text-xs font-bold font-heading border border-black whitespace-nowrap
      ${STATUS_STYLES[status] || 'bg-gray-200 text-black'} ${className}`}
  >
    {TASK_STATUS_LABELS[status] || status}
  </span>
);

export default Badge;
