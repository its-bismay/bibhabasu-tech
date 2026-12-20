import { createContext, useContext, useState, ReactNode } from 'react';

interface ScanModeContextValue {
  scanMode: boolean;
  toggleScanMode: () => void;
}

const ScanModeContext = createContext<ScanModeContextValue>({
  scanMode: true,
  toggleScanMode: () => {},
});

export function ScanModeProvider({ children }: { children: ReactNode }) {
  // Default ON so busy recruiters immediately see highlighted key points
  const [scanMode, setScanMode] = useState(true);
  return (
    <ScanModeContext.Provider
      value={{
        scanMode,
        toggleScanMode: () => setScanMode((prev) => !prev),
      }}
    >
      {children}
    </ScanModeContext.Provider>
  );
}

export function useScanMode() {
  return useContext(ScanModeContext);
}
