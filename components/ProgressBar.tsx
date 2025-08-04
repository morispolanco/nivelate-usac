
import React from 'react';

interface ProgressBarProps {
    progress: number; // A value between 0 and 100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    const safeProgress = Math.max(0, Math.min(100, progress));

    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-primary">Progreso</span>
                <span className="text-sm font-medium text-primary">{`${Math.round(safeProgress)}%`}</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2.5">
                <div
                    className="bg-secondary h-2.5 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${safeProgress}%` }}
                ></div>
            </div>
        </div>
    );
};

export default ProgressBar;
