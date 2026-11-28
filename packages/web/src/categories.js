import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import BoltIcon from '@mui/icons-material/Bolt'
import ScienceIcon from '@mui/icons-material/Science'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy'
import SpaIcon from '@mui/icons-material/Spa'
import CategoryIcon from '@mui/icons-material/Category'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import ScatterPlotIcon from '@mui/icons-material/ScatterPlot'
import BreakfastDiningIcon from '@mui/icons-material/BreakfastDining'
import RiceBowlIcon from '@mui/icons-material/RiceBowl'
import BrunchDiningIcon from '@mui/icons-material/BrunchDining'
import BlenderIcon from '@mui/icons-material/Blender'
import LocalCafeIcon from '@mui/icons-material/LocalCafe'
import TapasIcon from '@mui/icons-material/Tapas'
import HiveIcon from '@mui/icons-material/Hive'
import OpacityIcon from '@mui/icons-material/Opacity'
import WaterDropIcon from '@mui/icons-material/WaterDrop'
import BakeryDiningIcon from '@mui/icons-material/BakeryDining'
import GrassIcon from '@mui/icons-material/Grass'
import ParkIcon from '@mui/icons-material/Park'
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf'
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage'
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety'
import LocalDrinkIcon from '@mui/icons-material/LocalDrink'
import CookieIcon from '@mui/icons-material/Cookie'
import ChildCareIcon from '@mui/icons-material/ChildCare'
import GrainIcon from '@mui/icons-material/Grain'
import CakeIcon from '@mui/icons-material/Cake'
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen'

const palette = {
  amber: { bg: '#fef3c7', color: '#d97706', border: '#fcd34d' },
  pink: { bg: '#fce7f3', color: '#db2777', border: '#f9a8d4' },
  blue: { bg: '#dbeafe', color: '#2563eb', border: '#93c5fd' },
  emerald: { bg: '#d1fae5', color: '#059669', border: '#6ee7b7' },
  violet: { bg: '#ede9fe', color: '#7c3aed', border: '#c4b5fd' },
  orange: { bg: '#ffedd5', color: '#ea580c', border: '#fdba74' },
  red: { bg: '#fee2e2', color: '#dc2626', border: '#fca5a5' },
  yellow: { bg: '#fef9c3', color: '#ca8a04', border: '#fde047' },
  lime: { bg: '#ecfccb', color: '#65a30d', border: '#bef264' },
  green: { bg: '#dcfce7', color: '#16a34a', border: '#86efac' },
  teal: { bg: '#ccfbf1', color: '#0d9488', border: '#5eead4' },
  cyan: { bg: '#cffafe', color: '#0891b2', border: '#67e8f9' },
  sky: { bg: '#e0f2fe', color: '#0284c7', border: '#7dd3fc' },
  indigo: { bg: '#e0e7ff', color: '#4f46e5', border: '#a5b4fc' },
  purple: { bg: '#f3e8ff', color: '#9333ea', border: '#d8b4fe' },
  fuchsia: { bg: '#fae8ff', color: '#c026d3', border: '#f0abfc' },
  rose: { bg: '#ffe4e6', color: '#e11d48', border: '#fda4af' },
  stone: { bg: '#f5f5f4', color: '#57534e', border: '#d6d3d1' },
  brown: { bg: '#f5ebe0', color: '#92400e', border: '#e7c9a9' },
}

// Key order is the display order on the home page.
const CATEGORY_META = {
  // Supplements
  'Protein': { icon: FitnessCenterIcon, colors: palette.amber },
  'Whey Protein': { icon: FitnessCenterIcon, colors: palette.amber },
  'Pre-Workout': { icon: BoltIcon, colors: palette.pink },
  'Creatine': { icon: ScienceIcon, colors: palette.blue },
  'BCAA': { icon: RestaurantIcon, colors: palette.emerald },
  'Vitamins': { icon: LocalPharmacyIcon, colors: palette.violet },
  'Multivitamins': { icon: LocalPharmacyIcon, colors: palette.violet },
  'Fish Oil': { icon: SpaIcon, colors: palette.orange },
  // Everyday health foods
  'Masalas': { icon: LocalFireDepartmentIcon, colors: palette.red },
  'Spices': { icon: ScatterPlotIcon, colors: palette.orange },
  'Breakfast Cereals': { icon: BreakfastDiningIcon, colors: palette.amber },
  'Oats': { icon: RiceBowlIcon, colors: palette.yellow },
  'Muesli & Granola': { icon: BrunchDiningIcon, colors: palette.lime },
  'Peanut & Nut Butters': { icon: BlenderIcon, colors: palette.brown },
  'Health Drinks': { icon: LocalCafeIcon, colors: palette.sky },
  'Protein & Energy Bars': { icon: BoltIcon, colors: palette.violet },
  'Healthy Snacks': { icon: TapasIcon, colors: palette.teal },
  'Honey': { icon: HiveIcon, colors: palette.amber },
  'Ghee': { icon: OpacityIcon, colors: palette.yellow },
  'Cooking Oils': { icon: WaterDropIcon, colors: palette.lime },
  'Atta & Flours': { icon: BakeryDiningIcon, colors: palette.stone },
  'Millets & Grains': { icon: GrassIcon, colors: palette.green },
  'Dry Fruits & Nuts': { icon: ParkIcon, colors: palette.brown },
  'Seeds & Superfoods': { icon: EnergySavingsLeafIcon, colors: palette.emerald },
  'Green & Herbal Tea': { icon: EmojiFoodBeverageIcon, colors: palette.green },
  'Chyawanprash': { icon: HealthAndSafetyIcon, colors: palette.purple },
  'Herbal Juices & ACV': { icon: LocalDrinkIcon, colors: palette.cyan },
  'Healthy Biscuits': { icon: CookieIcon, colors: palette.fuchsia },
  'Baby & Kids Food': { icon: ChildCareIcon, colors: palette.pink },
  'Salt': { icon: GrainIcon, colors: palette.blue },
  'Sweeteners & Jaggery': { icon: CakeIcon, colors: palette.rose },
  'Dals & Pulses': { icon: SoupKitchenIcon, colors: palette.indigo },
}

const DEFAULT_META = { icon: CategoryIcon, colors: { bg: '#eef2ff', color: '#6366f1', border: '#c7d2fe' } }

// Categories offered in the admin dropdowns.
export const CATEGORIES = [
  'Protein',
  'Creatine',
  'Pre-Workout',
  'BCAA',
  'Vitamins',
  ...Object.keys(CATEGORY_META).slice(Object.keys(CATEGORY_META).indexOf('Masalas')),
]

export function getCategoryMeta(category) {
  return CATEGORY_META[category] || DEFAULT_META
}

const ORDER = Object.keys(CATEGORY_META)

export function compareCategories(a, b) {
  const ia = ORDER.indexOf(a)
  const ib = ORDER.indexOf(b)
  if (ia === -1 && ib === -1) return a.localeCompare(b)
  if (ia === -1) return 1
  if (ib === -1) return -1
  return ia - ib
}
