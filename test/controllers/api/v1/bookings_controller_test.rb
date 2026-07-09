require "test_helper"

class Api::V1::BookingsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = User.create!(email: "tenant@example.com", password: "Secret123", password_confirmation: "Secret123")
    @headers = { "Authorization" => "Bearer #{JsonWebToken.encode(user_id: @user.id)}" }
    @property = Property.create!(code: "PROP-300", name: "Gamma Property")
    @building = Building.create!(property: @property, name: "Building A")
    @floor = Floor.create!(building: @building, floor_number: 1)
    @unit_type = UnitType.create!(unit_category: UnitCategory.create!(name: "Office"), name: "Desk")
    @unit = Unit.create!(building: @building, floor: @floor, unit_type: @unit_type, name: "Unit 101")
  end

  test "creates a booking with generated reference" do
    post api_v1_bookings_url,
         params: {
           booking: {
             user_id: @user.id,
             unit_id: @unit.id,
             booking_date: "2026-07-15",
             start_time: "10:00",
             end_time: "12:00",
             no_of_people: 3
           }
         },
         headers: @headers,
         as: :json

    assert_response :created
    body = JSON.parse(response.body)
    assert_equal @user.id, body.dig("data", "user_id")
    assert body.dig("data", "booking_reference").present?
  end
end
