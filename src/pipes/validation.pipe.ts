import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ValidationException } from "src/exceptions/validation.exception";

function isPrimitive(metatype: Function): boolean {
  return [String, Boolean, Number, Array, Object].includes(metatype as any);
}

@Injectable()
export class ValidationPipe implements PipeTransform<any> {
  async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
    if (!metadata.metatype || isPrimitive(metadata.metatype)) {
      return value;
    }
    const obj = plainToInstance(metadata.metatype, value);
    const errors = await validate(obj);

    if(errors.length) {
      let messages = errors.map(err => {
        return `${err.property} - ${Object.values(err.constraints!).join(", ")}`
      })

      throw new ValidationException(messages);
    }
    return value;
  }
}