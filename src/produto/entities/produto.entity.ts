import { IsNotEmpty, IsNumber } from 'class-validator';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produto' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  nome: string;

  @IsNotEmpty()
  @IsNumber()
  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  preco: number;

  @IsNotEmpty()
  @IsNumber()
  @Column({ type: 'int', nullable: false })
  quantidade: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  fabricante: string;

  @ManyToOne(() => Categoria, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  categoria: Categoria;
}
