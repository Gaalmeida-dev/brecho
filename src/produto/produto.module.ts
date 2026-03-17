import { Module } from "@nestjs/common";
import { Produto } from "./entities/produto.entity";
import { ProdutoService } from "./services/produto.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CategoriaService } from "../categoria/services/categoria.service";
import { CategoriaModule } from "../categoria/categoria.module";
import { ProdutoController } from "./controller/produto.controller";

@Module({
    imports: [TypeOrmModule.forFeature([Produto]), CategoriaModule],
    providers: [ProdutoService, CategoriaService],
    controllers: [ProdutoController],
    exports: [TypeOrmModule]
})
export class ProdutoModule {}