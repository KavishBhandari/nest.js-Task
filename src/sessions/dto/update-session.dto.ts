import {
    IsDateString,
    IsEnum,
} from 'class-validator';

import { sessionStatus } from '../../utils/constants';

export class UpdateSessionDto {
    @IsEnum(sessionStatus)
    status!: sessionStatus;

    @IsDateString()
    endedAt!: string;
};
