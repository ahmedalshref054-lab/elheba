import * as Icons from 'lucide-react';
import { Package } from 'lucide-react';

/**
 * Renders a lucide-react icon by name. Category icon names are stored
 * as plain strings in Firebase (e.g. "Carrot", "Apple") so admins can
 * pick any icon without redeploying code. Falls back to Package.
 */
export default function DynamicIcon({ name, ...props }) {
  const IconComponent = Icons[name] || Package;
  return <IconComponent {...props} />;
}
