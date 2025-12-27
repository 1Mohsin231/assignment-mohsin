// src/components/ViewModeSwitcher.tsx
import React from 'react';
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';
import { ViewList, ViewModule } from '@mui/icons-material';
import type { ViewMode } from '../types/types';

interface ViewModeSwitcherProps {
  currentMode: ViewMode;
  onModeChange: (newMode: ViewMode) => void;
}

/**
 * A professional UI switcher component for toggling between List and Card views.
 */
const ViewModeSwitcher: React.FC<ViewModeSwitcherProps> = ({ currentMode, onModeChange }) => {
  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    nextMode: ViewMode | null,
  ) => {
    // Prevent the user from deselecting the current view (keeps one active at all times)
    if (nextMode !== null) {
      onModeChange(nextMode);
    }
  };

  return (
    <ToggleButtonGroup
      value={currentMode}
      exclusive
      onChange={handleChange}
      aria-label="view mode switcher"
      size="small"
      color="primary"
    >
      <ToggleButton value="list" aria-label="list view">
        <Tooltip title="List View">
          <ViewList fontSize="small" />
        </Tooltip>
      </ToggleButton>
      
      <ToggleButton value="card" aria-label="card view">
        <Tooltip title="Grid View">
          <ViewModule fontSize="small" />
        </Tooltip>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default ViewModeSwitcher;