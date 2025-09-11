import React from 'react';

import { UserType } from '../types';
import PatientNavigator from './PatientNavigator';
import ProviderNavigator from './ProviderNavigator';

interface AppNavigatorProps {
  userType: UserType;
  onLogout: () => void;
}

export default function AppNavigator({ userType, onLogout }: AppNavigatorProps) {
  if (userType === 'patient') {
    return <PatientNavigator onLogout={onLogout} />;
  } else if (userType === 'provider') {
    return <ProviderNavigator onLogout={onLogout} />;
  }

  // This should never happen, but just in case
  return null;
}
