import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import FoundationIcon from '@mui/icons-material/Foundation';
import GroupIcon from '@mui/icons-material/Group';
import BugReportIcon from '@mui/icons-material/BugReport';
import BusinessIcon from '@mui/icons-material/Business';

export const services = [
  {
    id: 1,
    title: "Industrial & General Cleaning",
    description: "Comprehensive janitorial and industrial cleaning solutions for commercial and residential properties.",
    icon: <CleaningServicesIcon fontSize="large" />,
  },
  {
    id: 2,
    title: "Logistics & Supply Chain",
    description: "Efficient haulage, transportation, distribution, and procurement services tailored to your timeline.",
    icon: <LocalShippingIcon fontSize="large" />,
  },
  {
    id: 3,
    title: "Construction & Civil Works",
    description: "End-to-end building construction, renovation, maintenance, and civil engineering projects.",
    icon: <FoundationIcon fontSize="large" />,
  },
  {
    id: 4,
    title: "Manpower & Outsourcing",
    description: "Strategic recruitment, workforce management, and professional manpower supply.",
    icon: <GroupIcon fontSize="large" />,
  },
  {
    id: 5,
    title: "Fumigation & Pest Control",
    description: "Advanced environmental management, disinfection, and pest eradication services.",
    icon: <BugReportIcon fontSize="large" />,
  },
  {
    id: 6,
    title: "Facility Management",
    description: "Holistic property maintenance, asset acquisition, leasing, and operational management.",
    icon: <BusinessIcon fontSize="large" />,
  },
];