# CreateTransactionRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sourceAccountId** | **string** |  | [optional] [default to undefined]
**destinationAccountId** | **string** |  | [optional] [default to undefined]
**type** | [**TransactionType**](TransactionType.md) |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { CreateTransactionRequest } from './api';

const instance: CreateTransactionRequest = {
    sourceAccountId,
    destinationAccountId,
    type,
    amount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
