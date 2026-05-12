# Authentication API Documentation

## 1. Register User

Create a new user account. Upon success, an OTP will be sent to the user's email.

- **Endpoint:** `POST /api/auth/register`
- **Rate Limit:** Enabled (Register Limiter)
- **Validation:** Required fields: `username`, `email`, `password`

### Request Body

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "strongpassword123"
}
```

### Responses

#### Success — `201 Created`

```json
{
  "message": "Đăng ký thành công. Vui lòng kiểm tra email để lấy mã OTP."
}
```

#### Error — `400 Bad Request`

Email or Username already exists:

```json
{
  "message": "Email hoặc Username đã tồn tại."
}
```

#### Error — `500 Internal Server Error`

```json
{
  "message": "Lỗi server nội bộ."
}
```

---

## 2. Verify OTP

Verify the user's account using the OTP code sent to their email.

- **Endpoint:** `POST /api/auth/verify-otp`
- **Rate Limit:** Enabled (OTP Limiter)
- **Validation:** Required fields: `email`, `otpCode`

### Request Body

```json
{
  "email": "john@example.com",
  "otpCode": "123456"
}
```

### Responses

#### Success — `200 OK`

```json
{
  "message": "Xác thực tài khoản thành công!"
}
```

#### Error — `400 Bad Request`

##### User not found

```json
{
  "message": "Không tìm thấy người dùng."
}
```

##### Already verified

```json
{
  "message": "Tài khoản đã được xác thực trước đó."
}
```

##### Invalid OTP

```json
{
  "message": "Mã OTP không chính xác."
}
```

##### OTP Expired

```json
{
  "message": "Mã OTP đã hết hạn."
}
```

#### Error — `500 Internal Server Error`

```json
{
  "message": "Lỗi server nội bộ."
}
```

---

# Implementation Notes for FE

- **Base URL:** Ensure your API requests are prefixed with the base server URL (e.g., `http://localhost:5000`).
- **Error Handling:** Display the `message` from the error response directly to the user for feedback.
- **Redirects:** After a successful `verify-otp`, redirect the user to the login page.