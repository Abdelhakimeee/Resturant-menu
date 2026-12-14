import type { MenuItem } from '../types'

// Static menu data. Will be replaced by an API call once the backend exists.
// Prices are in Moroccan dirhams (MAD).
export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 'moroccan-salad',
    name: 'سلطة مغربية',
    description: 'طماطم وخيار وبصل مع الكزبرة وزيت الزيتون.',
    price: 25,
    category: 'starters',
    image: '/images/dishes/moroccan-salad.webp',
  },
  {
    id: 'harira',
    name: 'حريرة',
    description: 'شوربة مغربية تقليدية بالعدس والحمص والطماطم، تقدّم مع التمر.',
    price: 20,
    category: 'starters',
    image: '/images/dishes/harira.webp',
  },
  {
    id: 'briouats',
    name: 'بريوات بالدجاج',
    description: 'رقائق مقرمشة محشوة بالدجاج والتوابل المغربية.',
    price: 35,
    category: 'starters',
    image: '/images/dishes/briouats.webp',
  },

  // Mains
  {
    id: 'chicken-tagine',
    name: 'طاجين الدجاج بالليمون والزيتون',
    description: 'دجاج مطهو ببطء مع الليمون المصيّر والزيتون والتوابل.',
    price: 75,
    category: 'mains',
    image: '/images/dishes/chicken-tagine.webp',
    featured: true,
  },
  {
    id: 'couscous',
    name: 'كسكس بالخضر',
    description: 'كسكس مفوّر بالبخار مع سبع خضر ومرق غني.',
    price: 70,
    category: 'mains',
    image: '/images/dishes/couscous.webp',
    featured: true,
  },
  {
    id: 'pastilla',
    name: 'بسطيلة الدجاج',
    description: 'رقائق الورقة باللوز والدجاج والقرفة والسكر.',
    price: 85,
    category: 'mains',
    image: '/images/dishes/pastilla.webp',
    featured: true,
  },
  {
    id: 'grilled-salmon',
    name: 'سلمون مشوي',
    description: 'فيليه سلمون مشوي مع صلصة الزبدة والليمون.',
    price: 110,
    category: 'mains',
    image: '/images/dishes/grilled-salmon.webp',
  },
  {
    id: 'tacos',
    name: 'تاكوس',
    description: 'تاكوس بالدجاج والبطاطس والجبن، يحبه الصغار والكبار.',
    price: 45,
    category: 'mains',
    image: '/images/dishes/tacos.webp',
  },

  // Desserts
  {
    id: 'fruit-salad',
    name: 'سلطة فواكه',
    description: 'فواكه موسمية طازجة: موز وتفاح وبرتقال.',
    price: 25,
    category: 'desserts',
    image: '/images/dishes/fruit-salad.webp',
  },
  {
    id: 'chocolate-fondue',
    name: 'فوندو الشوكولاتة',
    description: 'فواكه متنوعة ومارشميلو مع شوكولاتة ساخنة.',
    price: 50,
    category: 'desserts',
    image: '/images/dishes/chocolate-fondue.webp',
  },
  {
    id: 'waffle',
    name: 'وافل',
    description: 'وافل ساخن بالموز وصلصة الشوكولاتة بالبندق.',
    price: 35,
    category: 'desserts',
    image: '/images/dishes/waffle.webp',
  },
  {
    id: 'cupcake',
    name: 'كب كيك',
    description: 'كعكة صغيرة بكريمة الحليب والشوكولاتة.',
    price: 20,
    category: 'desserts',
    image: '/images/dishes/cupcake.webp',
  },

  // Drinks
  {
    id: 'mint-tea',
    name: 'أتاي بالنعناع',
    description: 'شاي أخضر بالنعناع الطازج على الطريقة المغربية.',
    price: 15,
    category: 'drinks',
    image: '/images/dishes/mint-tea.webp',
  },
  {
    id: 'orange-juice',
    name: 'عصير برتقال',
    description: 'برتقال طازج معصور عند الطلب.',
    price: 18,
    category: 'drinks',
    image: '/images/dishes/orange-juice.webp',
  },
  {
    id: 'avocado-smoothie',
    name: 'عصير الأفوكادو',
    description: 'أفوكادو بالحليب والتمر والفواكه الجافة.',
    price: 25,
    category: 'drinks',
    image: '/images/dishes/avocado-smoothie.webp',
  },
]

export const featuredItems = menuItems.filter((item) => item.featured)
