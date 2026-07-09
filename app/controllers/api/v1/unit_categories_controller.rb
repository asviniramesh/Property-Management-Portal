class Api::V1::UnitCategoriesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = UnitCategory.order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    unit_category = UnitCategory.find(params[:id])
    render_success(unit_category)
  end

  def create
    unit_category = UnitCategory.create!(unit_category_params)
    render_success(unit_category, status: :created)
  end

  def update
    unit_category = UnitCategory.find(params[:id])
    unit_category.update!(unit_category_params)
    render_success(unit_category)
  end

  def destroy
    unit_category = UnitCategory.find(params[:id])
    unit_category.destroy!
    head :no_content
  end

  private

  def unit_category_params
    params.require(:unit_category).permit(:name)
  end
end
