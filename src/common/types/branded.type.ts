declare const __brand: unique symbol;
type Brand<B> = { [__brand]: B };
export type Branded<T, B> = T & Brand<B>;

export type AccessKeyId = Branded<string, 'AccessKeyId'>;
export type AccessKeySecret = Branded<string, 'AccessKeySecret'>;
export type SecurityToken = Branded<string, 'SecurityToken'>;
export type RamRoleArn = Branded<string, 'RamRoleArn'>;
export type BucketName = Branded<string, 'BucketName'>;
export type SessionName = Branded<string, 'SessionName'>;
