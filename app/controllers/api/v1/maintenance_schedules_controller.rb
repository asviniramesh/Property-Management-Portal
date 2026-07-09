class Api::V1::MaintenanceSchedulesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = MaintenanceSchedule.order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    schedule = MaintenanceSchedule.find(params[:id])
    render_success(schedule)
  end

  def create
    schedule = MaintenanceSchedule.create!(maintenance_schedule_params)
    render_success(schedule, status: :created)
  end

  def update
    schedule = MaintenanceSchedule.find(params[:id])
    schedule.update!(maintenance_schedule_params)
    render_success(schedule)
  end

  def destroy
    schedule = MaintenanceSchedule.find(params[:id])
    schedule.destroy!
    head :no_content
  end

  private

  def maintenance_schedule_params
    params.require(:maintenance_schedule).permit(:unit_id, :start_date, :end_date, :reason, :status)
  end
end
