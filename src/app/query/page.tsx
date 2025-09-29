import { prisma } from '@/lib/prisma/prisma'

interface TableData {
  id: bigint,
  name: string
}

export default async function HomePage() {
  const data: TableData[] = await prisma.users.findMany({
    select: { id: true, name: true }, // Select specific fields
    take: 10, // Limit results
    orderBy: { id: 'desc' } // Order by ID descending   
  })
  console.log(data);
  return (
    <div>
      <h1>Users from Database</h1>
      {data.map((item) => (
        <div key={item.id}>
          {/* Render your data with full type safety */}
          <p>Name: {item.name}</p>
          {/* Access other properties with autocomplete */}
        </div>
      ))}
    </div>
  )
}
