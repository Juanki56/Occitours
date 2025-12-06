// Mock data for admin dashboard sections - LIMPIO SIN CONTENIDO MÉDICO

export const mockUsers = [
  { id: '1', name: 'Carlos Ruiz', email: 'carlos@occitours.com', role: 'guide', status: 'Activo', joinDate: '2024-01-15', phone: '+57 301 234 5678' },
  { id: '2', name: 'Ana García', email: 'ana@occitours.com', role: 'advisor', status: 'Activo', joinDate: '2024-02-10', phone: '+57 310 987 6543' },
  { id: '3', name: 'María López', email: 'maria@occitours.com', role: 'client', status: 'Activo', joinDate: '2024-03-05', phone: '+57 320 456 7890' },
  { id: '4', name: 'Pedro Martínez', email: 'pedro@occitours.com', role: 'guide', status: 'Inactivo', joinDate: '2024-01-20', phone: '+57 315 234 5678' },
  { id: '5', name: 'Sofia Herrera', email: 'sofia@occitours.com', role: 'advisor', status: 'Activo', joinDate: '2024-02-28', phone: '+57 300 789 1234' }
];

export const mockPackages: Array<{id: string; name: string; [key: string]: any}> = [];
export const mockBookings: Array<any> = [];
export const mockFarms: Array<any> = [];
export const mockRoutes: Array<{id: string; name: string; status: string; [key: string]: any}> = [];
export const mockServices: Array<{id: string; name: string; [key: string]: any}> = [];
export const mockTransport: Array<any> = [];
export const mockSales: Array<{totalAmount: number; [key: string]: any}> = [];

export const mockRoles = [
  {
    id: '1',
    name: 'Administrador',
    description: 'Acceso completo al sistema de gestión turística',
    permissions: [
      'usuarios.crear', 'usuarios.leer', 'usuarios.editar', 'usuarios.eliminar',
      'reservas.crear', 'reservas.leer', 'reservas.editar', 'reservas.eliminar',
      'fincas.crear', 'fincas.leer', 'fincas.editar', 'fincas.eliminar',
      'rutas.crear', 'rutas.leer', 'rutas.editar', 'rutas.eliminar',
      'servicios.crear', 'servicios.leer', 'servicios.editar', 'servicios.eliminar',
      'ventas.crear', 'ventas.leer', 'ventas.editar', 'ventas.eliminar',
      'personal.crear', 'personal.leer', 'personal.editar', 'personal.eliminar',
      'roles.crear', 'roles.leer', 'roles.editar', 'roles.eliminar',
      'reportes.generar', 'configuracion.modificar'
    ],
    modules: ['Dashboard', 'Usuarios', 'Reservas', 'Fincas', 'Rutas', 'Servicios', 'Ventas', 'Empleados', 'Roles'],
    views: ['Lista completa', 'Formularios', 'Detalles', 'Reportes', 'Estadísticas'],
    fields: {
      usuarios: ['*'],
      reservas: ['*'],
      fincas: ['*'],
      rutas: ['*'],
      servicios: ['*'],
      ventas: ['*'],
      personal: ['*'],
      roles: ['*']
    },
    usersCount: 2,
    status: 'Activo',
    priority: 1,
    createdDate: '2023-01-01'
  },
  {
    id: '2',
    name: 'Asesor',
    description: 'Gestión completa del sistema con permisos limitados',
    permissions: [
      'usuarios.crear', 'usuarios.leer', 'usuarios.editar',
      'reservas.crear', 'reservas.leer', 'reservas.editar',
      'fincas.crear', 'fincas.leer', 'fincas.editar',
      'rutas.crear', 'rutas.leer', 'rutas.editar',
      'servicios.crear', 'servicios.leer', 'servicios.editar',
      'ventas.crear', 'ventas.leer', 'ventas.editar',
      'personal.crear', 'personal.leer', 'personal.editar'
    ],
    modules: ['Dashboard', 'Usuarios', 'Reservas', 'Fincas', 'Rutas', 'Servicios', 'Ventas', 'Empleados'],
    views: ['Lista completa', 'Formularios', 'Detalles'],
    fields: {
      usuarios: ['nombre', 'email', 'teléfono', 'rol'],
      reservas: ['*'],
      fincas: ['*'],
      rutas: ['*'],
      servicios: ['*'],
      ventas: ['*'],
      personal: ['nombre', 'especialidad']
    },
    usersCount: 5,
    status: 'Activo',
    priority: 2,
    createdDate: '2023-02-01'
  },
  {
    id: '3',
    name: 'Guía Turístico',
    description: 'Acceso a rutas, servicios y visualización de reservas asignadas',
    permissions: [
      'rutas.leer',
      'servicios.leer',
      'reservas.leer',
      'personal.leer'
    ],
    modules: ['Dashboard', 'Rutas', 'Servicios', 'Reservas'],
    views: ['Lista de asignaciones', 'Detalles'],
    fields: {
      rutas: ['*'],
      servicios: ['nombre', 'descripción', 'duración'],
      reservas: ['cliente', 'fecha', 'ruta', 'participantes'],
      personal: ['nombre', 'especialidad', 'disponibilidad']
    },
    usersCount: 8,
    status: 'Activo',
    priority: 3,
    createdDate: '2023-03-01'
  },
  {
    id: '4',
    name: 'Cliente',
    description: 'Acceso limitado para visualización de servicios y gestión de reservas propias',
    permissions: [
      'servicios.leer',
      'reservas.crear',
      'reservas.leer'
    ],
    modules: ['Dashboard', 'Servicios', 'Mis Reservas'],
    views: ['Catálogo', 'Mis reservas'],
    fields: {
      servicios: ['nombre', 'precio', 'descripción'],
      reservas: ['*']
    },
    usersCount: 156,
    status: 'Activo',
    priority: 4,
    createdDate: '2023-01-01'
  }
];

export const overviewStats = {
  totalUsers: 5,
  totalPackages: 0,
  totalBookings: 0,
  totalRevenue: 0,
  monthlyGrowth: 15.2,
  satisfactionRate: 4.7,
  activeGuides: 2,
  activeFarms: 0
};

export const salesAnalytics = {
  monthlyRevenue: [
    { month: 'Ene', paquetes: 2400000, fincas: 1800000, rutas: 900000, total: 5100000 },
    { month: 'Feb', paquetes: 2800000, fincas: 2200000, rutas: 1100000, total: 6100000 },
    { month: 'Mar', paquetes: 3200000, fincas: 2600000, rutas: 1300000, total: 7100000 },
    { month: 'Abr', paquetes: 2900000, fincas: 2400000, rutas: 1200000, total: 6500000 },
    { month: 'May', paquetes: 3400000, fincas: 2800000, rutas: 1400000, total: 7700000 },
    { month: 'Jun', paquetes: 3800000, fincas: 3200000, rutas: 1600000, total: 8600000 },
    { month: 'Jul', paquetes: 4200000, fincas: 3600000, rutas: 1800000, total: 9600000 },
    { month: 'Ago', paquetes: 3900000, fincas: 3400000, rutas: 1700000, total: 9000000 },
    { month: 'Sep', paquetes: 3600000, fincas: 3000000, rutas: 1500000, total: 8100000 },
    { month: 'Oct', paquetes: 3800000, fincas: 3200000, rutas: 1600000, total: 8600000 },
    { month: 'Nov', paquetes: 4100000, fincas: 3500000, rutas: 1750000, total: 9350000 },
    { month: 'Dic', paquetes: 4500000, fincas: 3800000, rutas: 1900000, total: 10200000 }
  ],
  salesByType: [
    { type: 'Paquetes', value: 45, amount: 41000000, color: '#8B5CF6' },
    { type: 'Fincas', value: 35, amount: 32000000, color: '#10B981' },
    { type: 'Rutas', value: 20, amount: 18000000, color: '#F59E0B' }
  ],
  paymentMethods: [
    { method: 'Tarjeta de Crédito', percentage: 40, amount: 36400000 },
    { method: 'Transferencia', percentage: 30, amount: 27300000 },
    { method: 'Efectivo', percentage: 20, amount: 18200000 },
    { method: 'Tarjeta de Débito', percentage: 10, amount: 9100000 }
  ],
  salesStatus: [
    { status: 'Pagado', count: 45, percentage: 60 },
    { status: 'Abono', count: 20, percentage: 27 },
    { status: 'Cotización', count: 10, percentage: 13 }
  ],
  topAdvisors: [
    { name: 'Ana García', sales: 25, revenue: 28500000, commission: 2850000 },
    { name: 'Sofia Herrera', sales: 18, revenue: 21200000, commission: 2120000 },
    { name: 'Carlos Mendoza', sales: 12, revenue: 14800000, commission: 1480000 },
    { name: 'Laura Pérez', sales: 8, revenue: 9500000, commission: 950000 }
  ],
  salesTrends: {
    totalSales: 91000000,
    growth: 15.2,
    averageTicket: 1365000,
    conversionRate: 24.5,
    repeatCustomers: 18.7
  }
};
