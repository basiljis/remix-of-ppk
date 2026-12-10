import { z } from "zod";

export const manualOrganizationSchema = z.object({
  name: z.string().trim().min(3, "Введите название организации (от 3 символов)").max(200),
  regionId: z.string().trim().min(1, "Выберите регион"),
});

export const contactRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Введите имя").max(100),
  email: z.string().trim().email("Проверьте почту для ответа").max(255),
  message: z.string().trim().min(10, "Опишите обращение подробнее").max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: "Необходимо согласие на обработку данных" }) }),
});