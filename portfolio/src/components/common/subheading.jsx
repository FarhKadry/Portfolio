import React from 'react';
const Subheading = ({ as: Tag = 'h3', alt = false, className = '', children }) => {
  return <Tag className={`${alt ? 'subheading_alt' : 'subheading'} ${className}`}>{children}</Tag>;
};

export default Subheading;