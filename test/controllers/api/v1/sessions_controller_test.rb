require "test_helper"

class Api::V1::SessionsControllerTest < ActionDispatch::IntegrationTest
  test "login returns a JWT for valid credentials" do
    User.create!(email: "tenant@example.com", password: "Secret123", password_confirmation: "Secret123")

    post api_v1_sessions_url, params: { email: "tenant@example.com", password: "Secret123" }, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert body["token"].present?
    assert_equal "tenant@example.com", body.dig("user", "email")
  end

  test "login rejects invalid credentials" do
    User.create!(email: "tenant@example.com", password: "Secret123", password_confirmation: "Secret123")

    post api_v1_sessions_url, params: { email: "tenant@example.com", password: "wrong-pass" }, as: :json

    assert_response :unauthorized
    body = JSON.parse(response.body)
    assert_equal "Invalid email or password", body["error"]
  end

  test "protected endpoints reject requests without a token" do
    get api_v1_properties_url, as: :json

    assert_response :unauthorized
    body = JSON.parse(response.body)
    assert_equal "Authentication token is missing", body["error"]
  end

  test "protected endpoints reject requests with an invalid token" do
    get api_v1_properties_url, headers: { "Authorization" => "Bearer bad-token" }, as: :json

    assert_response :unauthorized
    body = JSON.parse(response.body)
    assert_equal "Authentication token is invalid", body["error"]
  end

  test "protected endpoints accept requests with a valid token" do
    user = User.create!(email: "owner@example.com", password: "Secret123", password_confirmation: "Secret123")
    token = JsonWebToken.encode(user_id: user.id)

    get api_v1_properties_url, headers: { "Authorization" => "Bearer #{token}" }, as: :json

    assert_response :success
  end
end
