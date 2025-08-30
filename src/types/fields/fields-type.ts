import type { FieldType } from '@/types/fields/fields-config';
import {
  Calendar,
  CalendarDays,
  ChevronDown,
  Code,
  Database,
  ExternalLink,
  Hash,
  Link2,
  List,
  Mail,
  MapPin,
  Phone,
  Star,
  ToggleLeft,
  User,
} from 'lucide-react';

export const FIELD_TYPES: FieldType[] = [
  // Basic
  {
    id: 'TEXT',
    name: 'Text',
    description: 'Single line of text',
    icon: Database,
    category: 'Basic',
  },
  {
    id: 'NUMBER',
    name: 'Number',
    description: 'Numeric values',
    icon: Hash,
    category: 'Basic',
  },
  {
    id: 'BOOLEAN',
    name: 'True/False',
    description: 'True/false values',
    icon: ToggleLeft,
    category: 'Basic',
  },
  {
    id: 'DATE_TIME',
    name: 'Date and Time',
    description: 'Date with time',
    icon: CalendarDays,
    category: 'Basic',
  },
  {
    id: 'DATE',
    name: 'Date',
    description: 'Date without time',
    icon: Calendar,
    category: 'Basic',
  },
  {
    id: 'SELECT',
    name: 'Select',
    description: 'Single choice from options',
    icon: ChevronDown,
    category: 'Basic',
  },
  {
    id: 'MULTI_SELECT',
    name: 'Multi-select',
    description: 'Multiple choices from options',
    icon: List,
    category: 'Basic',
  },
  {
    id: 'RATING',
    name: 'Rating',
    description: 'Star rating system',
    icon: Star,
    category: 'Basic',
  },
  {
    id: 'EMAILS',
    name: 'Emails',
    description: 'Email address collection',
    icon: Mail,
    category: 'Basic',
  },
  {
    id: 'PHONES',
    name: 'Phones',
    description: 'Phone number collection',
    icon: Phone,
    category: 'Basic',
  },
  {
    id: 'LINKS',
    name: 'Links',
    description: 'URL collection',
    icon: ExternalLink,
    category: 'Basic',
  },
  {
    id: 'FULL_NAME',
    name: 'Full Name',
    description: 'First and last name',
    icon: User,
    category: 'Basic',
  },
  {
    id: 'ADDRESS',
    name: 'Address',
    description: 'Complete address information',
    icon: MapPin,
    category: 'Basic',
  },
  {
    id: 'CURRENCY',
    name: 'Currency',
    description: 'Monetary values',
    icon: Hash,
    category: 'Basic',
  },

  // Relation
  {
    id: 'RELATION',
    name: 'Relation',
    description: 'Link to another object',
    icon: Link2,
    category: 'Relation',
  },

  // Advanced
  {
    id: 'RAW_JSON',
    name: 'JSON',
    description: 'JSON data structure',
    icon: Code,
    category: 'Advanced',
  },
  {
    id: 'UNIQUE_ID',
    name: 'Unique ID',
    description: 'Unique identifier',
    icon: Hash,
    category: 'Advanced',
  },
  {
    id: 'ARRAY',
    name: 'Array',
    description: 'Array of values',
    icon: List,
    category: 'Advanced',
  },
];

export const EXCLUDED_TYPES = ['NUMERIC', 'RICH_TEXT', 'RICH_TEXT_V2', 'ACTOR'];

export const FIELD_NAME_MAXIMUM_LENGTH = 50;

export const ICONS = {
  Database,
  Hash,
  ToggleLeft,
  Calendar,
  CalendarDays,
  ChevronDown,
  List,
  Link2,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  User,
  Star,
  Code,
};
