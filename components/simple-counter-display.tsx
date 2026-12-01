"use client";

import { useState, useEffect } from 'react';

interface ProcessingCounts {
  totalFiles: number;
  totalSizeBytes: number;
}

// Format numbers locally
const formatNumber = (num: number): string => {
  return num.toLocaleString();
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

function AnimatedCounter({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value === displayValue) return;
    
    setIsAnimating(true);
    const startValue = displayValue;
    const endValue = value;
    const difference = endValue - startValue;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (difference * easeOutCubic));
      
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(endValue);
        setIsAnimating(false);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, duration, displayValue]);

  return (
    <span className="relative inline-block">
      <span 
        className={`transition-[transform,opacity] duration-300 ease-out ${
          ''
        }`}
      >
        {formatNumber(displayValue || 0)}
      </span>
    </span>
  );
}

function AnimatedFileSize({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value === displayValue) return;
    
    setIsAnimating(true);
    const startValue = displayValue;
    const endValue = value;
    const difference = endValue - startValue;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (difference * easeOutCubic));
      
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(endValue);
        setIsAnimating(false);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, duration, displayValue]);

  return (
    <span className="relative inline-block">
      <span 
        className={`transition-[transform,opacity] duration-300 ease-out ${
          ''
        }`}
      >
        {formatFileSize(displayValue || 0)}
      </span>
    </span>
  );
}

export function SimpleCounterDisplay() {
  const [counts, setCounts] = useState<ProcessingCounts>({
    totalFiles: 12450,
    totalSizeBytes: 45 * 1024 * 1024 * 1024 // 45 GB
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Fetch real-time stats from the API
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        if (response.ok) {
          const data = await response.json();
          setCounts(data);
        }
      } catch (error) {
        console.error('Failed to fetch processing stats', error);
      }
    };

    // Initial fetch
    fetchStats();

    // Poll for updates every 10 seconds
    const interval = setInterval(fetchStats, 10000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="p-6" aria-hidden>
        <div className="h-9 w-28 rounded bg-muted" />
        <div className="mt-2 h-5 w-40 rounded bg-muted" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-3xl font-medium tabular-nums">
        <AnimatedCounter value={counts.totalFiles} />
      </div>
      <div className="mt-2 text-sm text-muted-foreground">
        Files processed so far, <span className="tabular-nums"><AnimatedFileSize value={counts.totalSizeBytes} /></span> in total
      </div>
    </div>
  );
}
