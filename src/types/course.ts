// model Course {
//     id          Int      @id @default(autoincrement())
//     slug        String   @unique
//     tittle      String
//     description String
//     price       Int      @default(0)
//     hrefImg     String
//     createdAt   DateTime @default(now())
//     updatedAt   DateTime @updatedAt
//     UserId      Int
//     Author      User     @relation(fields: [UserId], references: [id])
// }

export type Course = {
    UserId: number
    tittle: string,
    slug: string,
    price: number,
    description: string
    hrefImg: string
    updatedAt: Date
}  
