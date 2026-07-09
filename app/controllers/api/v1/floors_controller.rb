class Api::V1::FloorsController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = Floor.where(building_id: params[:building_id]).order(:floor_number)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    floor = Floor.find(params[:id])
    render_success(floor)
  end

  def create
    floor = Floor.create!(floor_params)
    render_success(floor, status: :created)
  end

  def update
    floor = Floor.find(params[:id])
    floor.update!(floor_params)
    render_success(floor)
  end

  def destroy
    floor = Floor.find(params[:id])
    floor.destroy!
    head :no_content
  end

  private

  def floor_params
    params.require(:floor).permit(:building_id, :floor_number, :name, :description, :status)
  end
end
