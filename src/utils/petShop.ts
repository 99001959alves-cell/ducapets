export type CategoryFilter = 'all' | 'nutrition' | 'care' | 'lifestyle';

export interface ProductCategory {
  id: string;
  title: string;
  audience: string;
  description: string;
  filterGroup: Exclude<CategoryFilter, 'all'>;
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: string;
  visualVariant?: 'accessories' | 'dogs-cats';
  whatsappTopic: string;
}

export interface StoreInfo {
  name: string;
  neighborhood: string;
  cityState: string;
  streetAddress: string;
  fullAddress: string;
  mapsQuery: string;
}

export const WHATSAPP_NUMBER = '557798531422';

export const STORE_INFO: StoreInfo = {
  name: "Duca Pet's",
  streetAddress: 'Avenida Castelo Branco, 939',
  neighborhood: 'Santa Luzia',
  cityState: 'Barreiras - Bahia, Brasil',
  fullAddress: 'Avenida Castelo Branco, 939 - Santa Luzia, Barreiras - Bahia, Brasil',
  mapsQuery: 'Avenida Castelo Branco, 939 - Santa Luzia, Barreiras - Bahia, Brasil',
};

export const CATEGORY_FILTERS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'Todas as categorias' },
  { id: 'nutrition', label: 'Alimentação & Snacks' },
  { id: 'care', label: 'Higiene & Diversão' },
  { id: 'lifestyle', label: 'Acessórios' },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'racoes',
    title: 'Rações e alimentação',
    audience: 'Sabor · Nutrição equilibrada',
    description:
      'Opções pensadas para cada fase da vida, contribuindo para a energia, disposição e bem-estar diário do seu pet.',
    filterGroup: 'nutrition',
    imagePath: '/assets/aistudio/32d2cb3e03225592238f1d98c066c825_f0826af4.jpg',
    imageAlt: 'Comedouros de inox com ração seca para cães e gatos',
    imagePosition: 'object-[center_58%]',
    whatsappTopic: 'Rações e alimentação',
  },
  {
    id: 'petiscos',
    title: 'Petiscos e snacks',
    audience: 'Recompensas · Momentos de carinho',
    description:
      'Agrados saborosos para fortalecer a rotina de adestramento, celebrar conquistas e demonstrar afeto no dia a dia.',
    filterGroup: 'nutrition',
    imagePath: '/assets/aistudio/1cae3ca80f11aecdaf1fd29709ddb104_824cc706.jpg',
    imageAlt: 'Tigela branca com petiscos assados em formato de patinha e ossinho',
    imagePosition: 'object-center',
    whatsappTopic: 'Petiscos e snacks',
  },
  {
    id: 'brinquedos',
    title: 'Brinquedos e diversão',
    audience: 'Estímulo · Gasto de energia',
    description:
      'Itens variados que incentivam o movimento, reduzem o tédio e tornam os momentos de brincadeira ainda mais alegres.',
    filterGroup: 'care',
    imagePath: '/assets/aistudio/60f0122082de9b10f86dfc32322fa50f_2883aaa0.jpg',
    imageAlt: 'Gato branco e cachorro golden retriever com corda colorida e bolinhas de brinquedo no tapete',
    imagePosition: 'object-bottom',
    whatsappTopic: 'Brinquedos e diversão',
  },
  {
    id: 'higiene',
    title: 'Higiene e cuidados',
    audience: 'Limpeza · Conforto diário',
    description:
      'Produtos essenciais para manter pelagem, patas e ambiente sempre limpos, garantindo mais conforto dentro de casa.',
    filterGroup: 'care',
    imagePath: '/assets/aistudio/914aab335d0cbcb946d05701371084eb_8cfe50c7.jpg',
    imageAlt: 'Filhote tomando banho na banheira com shampoo e escova de cuidado',
    imagePosition: 'object-[center_42%]',
    whatsappTopic: 'Higiene e cuidados',
  },
  {
    id: 'acessorios',
    title: 'Acessórios',
    audience: 'Passeio · Descanso em casa',
    description:
      'Coleiras, guias, comedouros e itens práticos para tornar cada passeio mais seguro e a rotina no lar muito mais confortável.',
    filterGroup: 'lifestyle',
    imagePath: '/assets/aistudio/e8b03fc23f5097a1fa9402ad980bf67e_2a04b73d.jpg',
    imageAlt: 'Peitoral ajustável e guia resistente para passeio de cães',
    imagePosition: 'object-center',
    whatsappTopic: 'Acessórios para pets',
  },
];

export interface DifferentialItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName: 'heart' | 'layers' | 'message' | 'sparkles';
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'carinho',
    index: '01',
    title: 'Cuidado e carinho com os animais',
    description:
      'Cada recomendação começa pelo respeito ao ritmo, ao porte e ao bem-estar do seu companheiro.',
    iconName: 'heart',
  },
  {
    id: 'necessidades',
    index: '02',
    title: 'Produtos para diferentes necessidades',
    description:
      'Variedade pensada para acompanhar filhotes, adultos e pets seniores em suas rotinas específicas.',
    iconName: 'layers',
  },
  {
    id: 'atendimento',
    index: '03',
    title: 'Atendimento próximo e atencioso',
    description:
      'Conversa clara e acolhedora para tirar dúvidas e ajudar você a escolher com tranquilidade.',
    iconName: 'message',
  },
  {
    id: 'rotina',
    index: '04',
    title: 'Tudo para facilitar a rotina do seu pet',
    description:
      'Alimentação, higiene, diversão e acessórios reunidos em um espaço prático no bairro Santa Luzia.',
    iconName: 'sparkles',
  },
];

export function filterProductCategories(
  categories: ProductCategory[],
  filter: CategoryFilter
): ProductCategory[] {
  if (filter === 'all') {
    return categories;
  }
  return categories.filter((category) => category.filterGroup === filter);
}

export function buildWhatsAppUrl(topic?: string, petNameOrType?: string): string {
  const cleanTopic = topic?.trim();
  const cleanPet = petNameOrType?.trim();

  let message =
    "Olá, equipe Duca Pet's! Gostaria de falar com vocês e tirar uma dúvida sobre produtos para o meu pet.";
  if (cleanTopic && cleanPet) {
    message = `Olá, equipe Duca Pet's! Gostaria de informações sobre ${cleanTopic} para meu pet (${cleanPet}).`;
  } else if (cleanTopic) {
    message = `Olá, equipe Duca Pet's! Gostaria de saber mais sobre ${cleanTopic}.`;
  } else if (cleanPet) {
    message = `Olá, equipe Duca Pet's! Estou procurando itens para meu pet (${cleanPet}).`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsUrl(address: string = STORE_INFO.fullAddress): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;
}

export interface ContactFormInput {
  tutorName: string;
  petType: string;
  message: string;
}

export interface ContactFormErrors {
  tutorName?: string;
  message?: string;
}

export function validateContactForm(input: ContactFormInput): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (input.tutorName.trim().length < 2) {
    errors.tutorName = 'Por favor, informe seu nome.';
  }

  if (input.message.trim().length < 5) {
    errors.message = 'Conte rapidamente o que você procura para o seu pet.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
