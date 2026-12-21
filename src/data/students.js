function createAvatar(name, backgroundColor) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="${backgroundColor}"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#3159c7" font-family="Arial,sans-serif" font-size="54" font-weight="700">${initials}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const students = [
  {
    id: 'BC-2025-001',
    name: 'Amara Johnson',
    email: 'amara.johnson@example.com',
    course: 'Frontend Development',
    image: createAvatar('Amara Johnson', '#eaf0ff'),
  },
  {
    id: 'BC-2025-002',
    name: 'Mateo Rivera',
    email: 'mateo.rivera@example.com',
    course: 'UX/UI Design',
    image: createAvatar('Mateo Rivera', '#eaf7f1'),
  },
  {
    id: 'BC-2025-003',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    course: 'Data Analytics',
    image: createAvatar('Priya Patel', '#fff2e8'),
  },
  {
    id: 'BC-2025-004',
    name: 'Ethan Chen',
    email: 'ethan.chen@example.com',
    course: 'Full-Stack Development',
    image: createAvatar('Ethan Chen', '#f2ecff'),
  },
  {
    id: 'BC-2025-005',
    name: 'Sofia Martinez',
    email: 'sofia.martinez@example.com',
    course: 'Frontend Development',
    image: createAvatar('Sofia Martinez', '#ffeef1'),
  },
  {
    id: 'BC-2025-006',
    name: 'Noah Williams',
    email: 'noah.williams@example.com',
    course: 'Cybersecurity',
    image: createAvatar('Noah Williams', '#e9f4fb'),
  },
  {
    id: 'BC-2025-007',
    name: 'Aisha Hassan',
    email: 'aisha.hassan@example.com',
    course: 'UX/UI Design',
    image: createAvatar('Aisha Hassan', '#fff3e4'),
  },
  {
    id: 'BC-2025-008',
    name: 'Oliver Thompson',
    email: 'oliver.thompson@example.com',
    course: 'Data Analytics',
    image: createAvatar('Oliver Thompson', '#edf5e9'),
  },
  {
    id: 'BC-2025-009',
    name: 'Lina Kim',
    email: 'lina.kim@example.com',
    course: 'Full-Stack Development',
    image: createAvatar('Lina Kim', '#f5ecff'),
  },
  {
    id: 'BC-2025-010',
    name: 'Gabriel Okafor',
    email: 'gabriel.okafor@example.com',
    course: 'Cybersecurity',
    image: createAvatar('Gabriel Okafor', '#eaf3ff'),
  },
  {
    id: 'BC-2025-011',
    name: 'Chloe Nguyen',
    email: 'chloe.nguyen@example.com',
    course: 'Frontend Development',
    image: createAvatar('Chloe Nguyen', '#fff0e8'),
  },
  {
    id: 'BC-2025-012',
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    course: 'Product Management',
    image: createAvatar('James Wilson', '#f1efff'),
  },
];

export default students;
