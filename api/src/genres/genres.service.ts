import {
    Injectable,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class GenresService {
    constructor(private prisma: PrismaService) { }

    // Create a new genre
    async create(createGenreDto: CreateGenreDto) {
        try {
            return await this.prisma.genre.create({
                data: createGenreDto,
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException('A genre with this name already exists');
            }

            throw error;
        }
    }

    // Retrieve all genres
    async findAll() {
        return this.prisma.genre.findMany({
            orderBy: {
                name: 'asc',
            },
        });
    }

    // Retrieve one genre
    async findOne(id: number) {
        const genre = await this.prisma.genre.findUnique({
            where: { id },
            include: {
                books: true,
            },
        });

        if (!genre) {
            throw new NotFoundException(`Genre with ID ${id} not found`);
        }

        return genre;
    }

    // Update a genre
    async update(id: number, updateGenreDto: UpdateGenreDto) {
        try {
            return await this.prisma.genre.update({
                where: { id },
                data: updateGenreDto,
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Genre with ID ${id} not found`);
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new ConflictException('A genre with this name already exists');
            }

            throw error;
        }
    }

    // Delete a genre
    async remove(id: number) {
        try {
            return await this.prisma.genre.delete({
                where: { id },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException(`Genre with ID ${id} not found`);
            }

            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2003'
            ) {
                throw new ConflictException(
                    'Cannot delete this genre because it has associated books',
                );
            }

            throw error;
        }
    }
}