import {
  _Object,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Inject, Injectable } from '@nestjs/common';
import { Readable } from 'stream';

import { MINIO_EXCEPTION } from '../exceptions';
import { S3_CONNECTION } from '../module/s3.connection.module';

@Injectable()
export class MinioService {
  public bucket = 'files';

  constructor(@Inject(S3_CONNECTION) private readonly client: S3Client) {}

  async checkIfFileExists(key: string): Promise<boolean> {
    try {
      const command = new HeadObjectCommand({ Bucket: this.bucket, Key: key });
      await this.client.send(command);
      return true;
    } catch {
      return false;
    }
  }

  async deleteS3File(key: string): Promise<void> {
    const isExists = await this.checkIfFileExists(key);
    if (!isExists) throw new Error(MINIO_EXCEPTION.NOT_FOUND_FILE);
    try {
      const command = new DeleteObjectCommand({ Bucket: this.bucket, Key: key });
      await this.client.send(command);
    } catch (error) {
      throw new Error(`${MINIO_EXCEPTION.FAILED_DELETE_FILE}: ${error?.message}`);
    }
  }

  async downloadFile(key: string): Promise<Buffer> {
    const isExists = await this.checkIfFileExists(key);
    if (!isExists) throw new Error(MINIO_EXCEPTION.NOT_FOUND_FILE);
    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    const { Body } = await this.client.send(command);
    if (!Body) throw new Error(MINIO_EXCEPTION.EMPTY_BUFFER);
    const bufferArray = await Body.transformToByteArray();
    const buffer = Buffer.from(bufferArray);
    return buffer;
  }

  async downloadStream(key: string) {
    const isExists = await this.checkIfFileExists(key);
    if (!isExists) throw new Error(MINIO_EXCEPTION.NOT_FOUND_FILE);
    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    const { Body } = await this.client.send(command);
    if (!Body) throw new Error(MINIO_EXCEPTION.EMPTY_BUFFER);
    return Body as Readable;
  }

  async listFilesInFolder(prefix: string): Promise<string[]> {
    const data = await this.listS3Objects(prefix);
    if (!Array.isArray(data) || data.length === 0 || !data[0].Key)
      throw new Error(MINIO_EXCEPTION.FAILED_LIST_OBJECTS);
    return data.map((item) => item.Key!) ?? [];
  }

  async uploadFile(key: string, body: Buffer | Readable, contentType?: string) {
    try {
      const command = new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: contentType || 'application/octet-stream',
      });
      await this.client.send(command);
    } catch (error) {
      throw new Error(`${MINIO_EXCEPTION.FAILED_UPLOAD_FILE}: ${error?.message}`);
    }
  }

  private async listS3Objects(prefix: string): Promise<_Object[]> {
    if (prefix.startsWith('/')) prefix = prefix.slice(1);

    const param = {
      Bucket: this.bucket,
      ContinuationToken: undefined,
      Prefix: prefix,
    };
    async function getFilesRecursivelySub(
      param: { Bucket: string; ContinuationToken: string | undefined; Prefix: string },
      client: S3Client,
    ): Promise<_Object[]> {
      const command = new ListObjectsV2Command(param);
      const result = await client.send(command);
      if (result.IsTruncated) {
        param.ContinuationToken = result.NextContinuationToken;
        return [...result.Contents!, ...(await getFilesRecursivelySub(param, client))];
      } else {
        return result.Contents!;
      }
    }
    return getFilesRecursivelySub(param, this.client);
  }
}
