class Api::V1::NotificationsController < Api::V1::BaseController
  before_action :set_notification, only: %i[show update destroy]
  before_action :authorize_notification_access!, only: %i[show update destroy]
  before_action :require_admin!, only: %i[create destroy]

  def index
    scope = Notification.order(created_at: :desc)
    scope = scope.where(user_id: params[:user_id]) if params[:user_id].present?
    scope = scope.where(user_id: current_user.id) unless admin_user?
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    render_success(@notification)
  end

  def create
    notification = Notification.create!(notification_params)
    render_success(notification, status: :created)
  end

  def update
    @notification.update!(notification_params)
    render_success(@notification)
  end

  def destroy
    @notification.destroy!
    head :no_content
  end

  private

  def notification_params
    permitted = %i[user_id booking_id title message notification_type is_read]
    permitted.delete(:user_id) unless admin_user?
    params.require(:notification).permit(*permitted)
  end

  def set_notification
    @notification = Notification.find(params[:id])
  end

  def authorize_notification_access!
    authorize_owner_or_admin!(@notification.user_id)
  end
end
