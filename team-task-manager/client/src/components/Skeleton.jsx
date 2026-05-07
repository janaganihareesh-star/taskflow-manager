import React from 'react';

const Skeleton = ({ className }) => {
    return (
        <div className={`animate-pulse bg-gray-200 rounded-md ${className}`}>
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-100%] animate-shimmer"></div>
        </div>
    );
};

export default Skeleton;
