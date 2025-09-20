import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Post } from './posts.model';
import { FilesService } from 'src/files/files.service';

@Injectable()
export class PostsService {

  constructor(
    @InjectModel(Post) private postsRepository: typeof Post,
    private filesService: FilesService
  ) {}

  async createPost(dto: CreatePostDto, image: any) {
    const postWithTitleExists = await this.postsRepository.findOne({where: {title: dto.title}});
    if(postWithTitleExists) {
      throw new HttpException("Post with such title already exists", HttpStatus.BAD_REQUEST);
    }
    const fileName = await this.filesService.createFile(image);
    const post = await this.postsRepository.create({...dto, image: fileName});
    return post;
  }
}
