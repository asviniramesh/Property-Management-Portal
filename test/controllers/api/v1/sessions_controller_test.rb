require "test_helper"

class Api::V1::SessionsControllerTest < ActionDispatch::IntegrationTest
  test "admin login returns role-based dashboard payload" do
    post api_v1_sessions_url, params: { role: "admin" }, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal "admin", body["role"]
    assert_equal "Admin Portal", body["name"]
    assert body["properties"].is_a?(Array)
  end

  test "client login returns client-specific summary" do
    post api_v1_sessions_url, params: { role: "client" }, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal "client", body["role"]
    assert_equal "Client Portal", body["name"]
    assert body["properties"].is_a?(Array)
  end
end
