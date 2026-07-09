require "test_helper"

class Api::V1::PropertiesControllerTest < ActionDispatch::IntegrationTest
  setup do
    user = User.create!(email: "property-owner@example.com", password: "Secret123", password_confirmation: "Secret123")
    @headers = { "Authorization" => "Bearer #{JsonWebToken.encode(user_id: user.id)}" }
  end

  test "lists properties with pagination metadata" do
    Property.create!(code: "PROP-100", name: "Alpha Property")

    get api_v1_properties_url, headers: @headers, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert body["data"].is_a?(Array)
    assert_equal 1, body.dig("meta", "count")
  end

  test "creates a property with valid parameters" do
    post api_v1_properties_url,
         params: { property: { code: "PROP-200", name: "Beta Property" } },
        headers: @headers,
         as: :json

    assert_response :created
    body = JSON.parse(response.body)
    assert_equal "PROP-200", body.dig("data", "code")
    assert_equal "Beta Property", body.dig("data", "name")
  end
end
