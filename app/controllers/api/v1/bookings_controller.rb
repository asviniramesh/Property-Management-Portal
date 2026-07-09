require "securerandom"

class Api::V1::BookingsController < Api::V1::BaseController
  before_action :set_booking, only: %i[show update destroy]
  before_action :authorize_booking_access!, only: %i[show update destroy]

  def index
    scope = Booking.order(created_at: :desc)
    scope = scope.where(user_id: current_user.id) unless admin_user?
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    render_success(@booking)
  end

  def create
    booking = Booking.create!(resolved_booking_params.merge(booking_reference: generate_reference))
    render_success(booking, status: :created)
  end

  def update
    @booking.update!(resolved_booking_params)
    render_success(@booking)
  end

  def destroy
    @booking.destroy!
    head :no_content
  end

  private

  def booking_params
    permitted = %i[user_id unit_id amenity_id booking_date start_time end_time status no_of_people remarks]
    permitted.delete(:user_id) unless admin_user?
    params.require(:booking).permit(*permitted)
  end

  def resolved_booking_params
    attrs = booking_params.to_h
    if admin_user?
      attrs["user_id"] = attrs["user_id"].presence || @booking&.user_id
    else
      attrs["user_id"] = current_user.id
    end
    attrs
  end

  def set_booking
    @booking = Booking.find(params[:id])
  end

  def authorize_booking_access!
    authorize_owner_or_admin!(@booking.user_id)
  end

  def generate_reference
    "BK-#{Time.current.strftime('%Y%m%d%H%M%S')}-#{SecureRandom.hex(3).upcase}"
  end
end
