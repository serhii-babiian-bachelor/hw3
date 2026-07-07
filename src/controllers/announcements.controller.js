import prisma from '../../prisma/client.js';

// 1. Отримання списку з пошуком, сортуванням та пагінацією
export const getAnnouncements = async (req, res) => {
  const { search, sort, page } = req.query;
  
  const currentPage = Number(page) || 1;
  const perPage = 10;
  const skip = (currentPage - 1) * perPage;

  const where = {};
  if (search) {
    where.title = {
      contains: search,
      // Робимо пошук нечутливим до регістру
      mode: 'insensitive' 
    };
  }

  const orderBy = {
    createdAt: sort === 'oldest' ? 'asc' : 'desc'
  };

  // Запит даних та підрахунок кількості паралельно через Promise.all
  const [data, total] = await Promise.all([
    prisma.announcement.findMany({
      where,
      orderBy,
      skip,
      take: perPage
    }),
    prisma.announcement.count({ where })
  ]);

  const totalPages = Math.ceil(total / perPage);

  res.json({
    data,
    pagination: {
      total,
      page: currentPage,
      totalPages,
      perPage
    }
  });
};

// 2. Отримання одного оголошення за ID
export const getAnnouncementById = async (req, res) => {
  const id = Number(req.params.id);
  
  // Якщо запис не знайдено, findUniqueOrThrow автоматично викине помилку P2025 (код 404)
  const announcement = await prisma.announcement.findUniqueOrThrow({
    where: { id }
  });

  res.json(announcement);
};

// 3. Створення нового оголошення
export const createAnnouncement = async (req, res) => {
  const newAnnouncement = await prisma.announcement.create({
    data: req.body
  });

  res.status(201).json(newAnnouncement);
};

// 4. Часткове оновлення оголошення
export const updateAnnouncement = async (req, res) => {
  const id = Number(req.params.id);

  const updatedAnnouncement = await prisma.announcement.update({
    where: { id },
    data: req.body
  });

  res.json(updatedAnnouncement);
};

// 5. Видалення оголошення
export const deleteAnnouncement = async (req, res) => {
  const id = Number(req.params.id);

  await prisma.announcement.delete({
    where: { id }
  });

  // Статус 204 No Content не повинен містити тіла відповіді
  res.status(204).end();
};