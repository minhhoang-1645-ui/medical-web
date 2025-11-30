import React from 'react';
import PersonalAccountForm from './PersonalAccountForm';
import NotificationSettingsForm from './NotificationSettingsForm';
import SecurityPrivacyForm from './SecurityPrivacyForm';
import InterfaceLanguageForm from './InterfaceLanguageForm';

export default function SettingsContent({ selected }) {
  switch (selected) {
    case 'account': return <PersonalAccountForm />;
    case 'notifications': return <NotificationSettingsForm />;
    case 'security': return <SecurityPrivacyForm />;
    case 'interface': return <InterfaceLanguageForm />;
    default: return null;
  }
} 