# AuditLogResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [optional] [default to undefined]
**transactionId** | **string** |  | [optional] [default to undefined]
**user** | **string** |  | [optional] [default to undefined]
**previousStatus** | [**TransactionStatus**](TransactionStatus.md) |  | [optional] [default to undefined]
**newStatus** | [**TransactionStatus**](TransactionStatus.md) |  | [optional] [default to undefined]
**timestamp** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { AuditLogResponse } from './api';

const instance: AuditLogResponse = {
    id,
    transactionId,
    user,
    previousStatus,
    newStatus,
    timestamp,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
