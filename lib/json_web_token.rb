class JsonWebToken
  SECRET_KEY = Rails.application.credentials.secret_key_base || ENV["SECRET_KEY_BASE"] || "test-secret-key"
  ALGORITHM = "HS256"

  def self.encode(payload = nil, expires_at: 24.hours.from_now, **claims)
    token_payload = (payload || {}).merge(claims)
    JWT.encode(token_payload.merge(exp: expires_at.to_i), SECRET_KEY, ALGORITHM)
  end

  def self.decode(token)
    decoded_token = JWT.decode(token, SECRET_KEY, true, { algorithm: ALGORITHM })
    decoded_token.first
  rescue JWT::ExpiredSignature
    raise JWT::DecodeError, "Signature has expired"
  end
end