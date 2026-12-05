import {
    Injectable,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { FindBooksQueryDto } from './dto/find-books-query.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class BooksService {
    constructor(private prisma: PrismaService) { }

    // Create a new book
    async create(createBookDto: CreateBookDto) {
        try {
            const { publishedAt, ...bookData } = createBookDto;

            return await this.prisma.book.create({
                data: {
                    ...bookData,
                    publishedAt: publishedAt ? new Date(publishedAt) : null,
                },
                include: {
                    genre: true,
                },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException('A book with this ISBN already exists');
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2003'
            ) {
                throw new NotFoundException('The specified genre does not exist');
            }

            throw error;
        }
    }

    // Retrieve books with filtering, searching and pagination
    async findAll(query: FindBooksQueryDto) {
        const { genreId, search, page = 1, limit = 10 } = query;

        const where: Prisma.BookWhereInput = {};

        if (genreId !== undefined) {
            where.genreId = genreId;
        }

        if (search) {
            where.OR = [
                {
                    title: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    author: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
            ];
        }

        const skip = (page - 1) * limit;

        const [books, total] = await Promise.all([
            this.prisma.book.findMany({
                where,
                skip,
                take: limit,
                include: {
                    genre: true,
                },
                orderBy: {
                    title: 'asc',
                },
            }),
            this.prisma.book.count({ where }),
        ]);

        return {
            data: books,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    // Retrieve one book
    async findOne(id: number) {
        const book = await this.prisma.book.findUnique({
            where: { id },
            include: {
                genre: true,
            },
        });

        if (!book) {
            throw new NotFoundException(`Book with ID ${id} not found`);
        }

        return book;
    }

    // Update a book
    async update(id: number, updateBookDto: UpdateBookDto) {
        try {
            const { publishedAt, ...bookData } = updateBookDto;

            return await this.prisma.book.update({
                where: { id },
                data: {
                    ...bookData,
                    ...(publishedAt !== undefined && {
                        publishedAt: publishedAt ? new Date(publishedAt) : null,
                    }),
                },
                include: {
                    genre: true,
                },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Book with ID ${id} not found`);
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException('A book with this ISBN already exists');
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2003'
            ) {
                throw new NotFoundException('The specified genre does not exist');
            }

            throw error;
        }
    }

    // Delete a book
    async remove(id: number) {
        try {
            return await this.prisma.book.delete({
                where: { id },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Book with ID ${id} not found`);
            }

            throw error;
        }
    }
}