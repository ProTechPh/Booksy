// Sample data for services offered in the app
export const servicesData = [
  {
    id: 1,
    name: 'Haircut & Styling',
    category: 'Hair',
    price: 35,
    duration: 45, // in minutes
    description: 'Professional haircut and styling service tailored to your preferences. Includes consultation, wash, cut, and style.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 1, name: 'John Smith', rating: 4.8, available: true },
      { id: 2, name: 'Maria Garcia', rating: 4.9, available: true },
      { id: 3, name: 'David Kim', rating: 4.7, available: false },
    ]
  },
  {
    id: 2,
    name: 'Full Body Massage',
    category: 'Wellness',
    price: 80,
    duration: 60, // in minutes
    description: 'Relaxing full body massage to relieve tension and promote overall wellness. Choose from Swedish, deep tissue, or aromatherapy.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 4, name: 'Sarah Johnson', rating: 4.9, available: true },
      { id: 5, name: 'Michael Brown', rating: 4.8, available: true },
    ]
  },
  {
    id: 3,
    name: 'Manicure & Pedicure',
    category: 'Nails',
    price: 50,
    duration: 75, // in minutes
    description: 'Complete nail care for hands and feet. Includes nail shaping, cuticle care, exfoliation, and polish application.',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 6, name: 'Lisa Wang', rating: 4.7, available: true },
      { id: 7, name: 'Jennifer Lopez', rating: 4.9, available: false },
    ]
  },
  {
    id: 4,
    name: 'Facial Treatment',
    category: 'Skincare',
    price: 65,
    duration: 60, // in minutes
    description: 'Revitalizing facial treatment customized for your skin type. Includes cleansing, exfoliation, mask, and moisturizing.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 8, name: 'Emma Wilson', rating: 4.8, available: true },
      { id: 9, name: 'Robert Chen', rating: 4.6, available: true },
    ]
  },
  {
    id: 5,
    name: 'Hair Coloring',
    category: 'Hair',
    price: 90,
    duration: 120, // in minutes
    description: 'Professional hair coloring service. Includes consultation, color application, processing time, wash, and style.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 1, name: 'John Smith', rating: 4.8, available: true },
      { id: 2, name: 'Maria Garcia', rating: 4.9, available: true },
    ]
  },
  {
    id: 6,
    name: 'Teeth Whitening',
    category: 'Dental',
    price: 120,
    duration: 90, // in minutes
    description: 'Professional teeth whitening treatment. Safe and effective for a brighter smile.',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    providers: [
      { id: 10, name: 'Dr. James Wilson', rating: 4.9, available: true },
      { id: 11, name: 'Dr. Sophia Martinez', rating: 4.8, available: false },
    ]
  },
];

// Get all service categories
export const getCategories = () => {
  const categories = [...new Set(servicesData.map(service => service.category))];
  return categories;
};

// Get services by category
export const getServicesByCategory = (category) => {
  if (!category) return servicesData;
  return servicesData.filter(service => service.category === category);
};

// Get service by ID
export const getServiceById = (id) => {
  return servicesData.find(service => service.id === id);
};

export default {
  servicesData,
  getCategories,
  getServicesByCategory,
  getServiceById,
}; 