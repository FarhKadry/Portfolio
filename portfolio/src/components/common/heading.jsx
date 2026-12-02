import React from 'react';

const Heading = ({ as: Tag = 'h2', className = '', children }) => {
  return <Tag className={`heading ${className}`}>{children}</Tag>;
};

export default Heading;
